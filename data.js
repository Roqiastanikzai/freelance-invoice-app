const defaultClients = [
    {id:"client_1",name:"Ahmad",email: "ahmad@gmail.com"},
    {id:"client_2",name:"Mahmood",email:"mahmood@gmail.com"}
];
const defaultInvoices = [
    {id:"inv_1",clientId:"client_1",amount:250,status:"paid"},
    {id:"inv_2",clientId:"client_2",amount:400,status:"unpaid"}
];
export function loadData(key){
    const data = localStorage.getItem(key);
    if(!data){
        const defaults = key === 'clients'? defaultClients :defaultInvoices;
        localStorage.setItem(key,JSON.stringify(defaults));
        return defaults;
    }
 return JSON.parse(data);
}
export function saveData(key,dataArray){
    localStorage.setItem(key,JSON.stringify(dataArray));
}