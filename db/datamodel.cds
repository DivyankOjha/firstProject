namespace firstproject.db;

entity orders
{
    key orderId : Integer;
    newProperty : String(100);
    contactPerson : String(100);
    grossAmount : Decimal(10,0);
    currency : String(100);
}
