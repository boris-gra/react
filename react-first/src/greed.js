export function setupGreed(element) {

    const gridOptions = {
        // Row Data: The data to be displayed.
        rowData: [
            {make: 'Tesla2', model: 'Model Y', price: 64950, electric: true},
            {make: 'Ford2', model: 'F-Series', price: 33850, electric: false},
            {make: 'Toyota2', model: 'Corolla', price: 29600, electric: false},
            {make: 'Toyota3', model: 'Corolla3', price: 29600, electric: false},
            {make: 'Toyota3', model: 'Corolla3', price: 29600, electric: false},
            {make: 'Toyota23', model: 'Corolla3', price: 29600, electric: false},
        ],
        // Column Definitions: Defines the columns to be displayed.
        columnDefs: [{
            headerName: "Make & Model",
            valueGetter: p => p.data.make + " " + p.data.model,
        },
            {field: 'make', filter: true},{field: 'model', filter: true}, { field: "price", filter: true, valueFormatter: p => '£' + p.value.toLocaleString() }, {field: 'electric', filter: true}],
    };

    console.log("wwwwwwwww=",element.id)
// Your Javascript code to create the Data Grid
    const myGridElement = document.querySelector(`#${element.id}`);
    agGrid.createGrid(myGridElement, gridOptions);

}