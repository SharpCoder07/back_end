import { Request, Response, Router } from "express";
import zlib from 'zlib';
import countries from "../shared/dataSource/countries.json";
import states from "../shared/dataSource/states.json";

export class LocationController {
    public async countries(req: Request, res: Response) {
        try {
            // Create a list of countries
            const countryList = countries.map(country => ({
                id: country.id,
                name: country.name
            }));

            // Convert the list to JSON
            const countryListJson = JSON.stringify(countryList);

            // Compress the JSON data
            const compressedData = await new Promise<Buffer>((resolve, reject) => {
                zlib.deflate(countryListJson, (err, buffer) => {
                    if (err) reject(err);
                    else resolve(buffer);
                });
            });

            // Set headers for compressed data
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Content-Encoding', 'deflate');

            // Send compressed data
            res.end(compressedData);
        } catch (error) {
            console.error('Error fetching countries:', error);
            res.status(500).send('Error fetching countries');
        }
    }
    public async getCountryById(countryId: number) {
        return countries.find(country => country.id === countryId);
    }
    public async states(req: Request, res: Response) {
        const countryId = parseInt(req.params.id);
        const country = this.getCountryById(countryId);
        if (!country) {
            return res.status(404).send('Country not found');
        }
        const stateList = states
            .filter(state => state.country_id === countryId)
            .map(state => ({
                id: state.id,
                name: state.name,
            }));

        res.send(stateList);
    }
}