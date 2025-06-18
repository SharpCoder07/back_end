import { Response } from 'express';
import ExcelJS from 'exceljs';
import { log } from '../config/logger.config';

export const exportToExcel = async (
    data: any[],
    columns: Partial<ExcelJS.Column>[],
    res: Response,
    sheetName = 'Sheet1',
    filename = 'export.xlsx'
): Promise<void> => {
    try {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet(sheetName);
        worksheet.columns = columns;
        data.forEach(item => {
            worksheet.addRow({
                ...item,
                created_by: item.createdBy?.name || item.created_by,
                assigned_by: item.assignedBy?.name || item.assigned_by,
                assigned_to: item.assignedTo?.name || item.assigned_to
            });
        });

        // Format header row
        worksheet.getRow(1).eachCell((cell) => {
            cell.font = { bold: true };
        });

        // Set headers once
        res.setHeader(
            'Content-Type',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        );
        res.setHeader('Content-Disposition', `attachment; filename=${filename}`);

        await workbook.xlsx.write(res);
        res.end();
    } catch (error: any) {
        log.error("Error in exportToExcel", error);

        // If headers haven't been sent yet, send an error response
        if (!res.headersSent) {
            res.status(500).json({
                error: 'Failed to generate Excel file',
                message: error
            });
        }

        // Re-throw for additional error handling if needed
        throw error;
    }
};