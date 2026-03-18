using { testo } from '../db/schema';

@requires: 'authenticated-user'
service MeasurementService {

    @restrict: [
        { grant: 'READ', to: ['admin', 'worker', 'viewer'] },
        { grant: ['CREATE', 'DELETE'], to: 'admin' }
    ]
    entity Devices as projection on testo.Devices;

    @restrict: [
        { grant: 'READ', to: ['admin', 'worker', 'viewer'] },
        { grant: ['CREATE', 'DELETE'], to: ['admin', 'worker'] }
    ]
    entity Measurements as projection on testo.Measurements;

    function currentUser() returns {
        user: String;
        roles: array of String;
    }
}