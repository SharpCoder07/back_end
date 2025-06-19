import { Response } from 'express';
import * as XLSX from 'xlsx';
import { log } from '../config/logger.config';

export const exportToExcel = async (
  data: any[],
  columns: { header: string; key: string }[],
  res: Response,
  sheetName = 'Sheet1',
  filename = 'export.xlsx'
): Promise<void> => {
  try {
    // Transform data based on columns
    const formattedData = data.map((item) => {
      const row: Record<string, any> = {};
      columns.forEach((col) => {
        const key = col.key;
        if (key === 'created_by') {
          row[col.header] = item.createdBy?.name || item.created_by;
        } else if (key === 'assigned_by') {
          row[col.header] = item.assignedBy?.name || item.assigned_by;
        } else if (key === 'assigned_to') {
          row[col.header] = item.assignedTo?.name || item.assigned_to;
        } else {
          row[col.header] = item[key];
        }
      });
      return row;
    });

    // Create worksheet and workbook
    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

    // Generate buffer
    const excelBuffer = XLSX.write(workbook, {
      type: 'buffer',
      bookType: 'xlsx'
    });

    // Set headers
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader('Content-Disposition', `attachment; filename=${filename}`);

    res.send(excelBuffer);
  } catch (error: any) {
    log.error("Error in exportToExcel (xlsx)", error);

    if (!res.headersSent) {
      res.status(500).json({
        error: 'Failed to generate Excel file',
        message: error
      });
    }

    throw error;
  }
};
