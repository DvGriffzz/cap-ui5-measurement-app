namespace testo;

entity Devices {
    key ID : UUID;
    name : String;
    type : String;
}

entity Measurements {
    Key ID : UUID;
    value : Decimal;
    timestamp : Timestamp;
    device : Association to Devices; 
}