import Country from "../models/country";
import State from "../models/state";
import City from "../models/city";
import { BaseRepository } from "./base/base.repository";

export class LocationRepository extends BaseRepository<Country | State | City> {

    public async countryList() {
        try {
            return await Country.findAll({
                attributes: ['id', 'name'],
            });
        } catch (error: any) {
            console.error("Error in fetching users:", [error]);
            throw new Error(error.message);
        }
    }

    public async stateList(country_id: Number) {
        try {
            console.log(country_id, 'country_id');
           const stateList = await State.findAll({
               attributes: ['id', 'name'],
               where: {
                   country_id: country_id
               }
           })

           return stateList;
        } catch (error: any) {
            console.error("Error in fetching users:", [error]);
            throw new Error(error.message);
        }
    }

    public async cityList(state_id: Number) {
        try {
            console.log(state_id, 'state_id');
            const cityList = await City.findAll({
                attributes: ['id', 'name'],
                where: {
                    state_id: state_id
                }
            })

            return cityList;
        } catch (error: any) {
            console.error("Error in fetching users:", [error]);
            throw new Error(error.message);
        }
    }
}