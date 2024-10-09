import { LocationRepository } from "../repositories/location.repository";

export class LocationService {
    protected locationRepository : LocationRepository;

    public constructor() {
        this.locationRepository = new LocationRepository;
    }
    public async countryList() {
        return await this.locationRepository.countryList();
    }

    public async stateList(country_id:Number) {
        return await this.locationRepository.stateList(country_id);
    }

    public async cityList(state_id:Number) {
        return await this.locationRepository.cityList(state_id);
    }
}