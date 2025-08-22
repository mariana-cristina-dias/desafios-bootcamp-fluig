function defineStructure() {

}
function onSync(lastSyncDate) {

}
function createDataset(fields, constraints, sortFields) {

    var newDataset = DatasetBuilder.newDataset();

    newDataset.addColumn("codigo_musica");
    newDataset.addColumn("nome_musica");
    newDataset.addColumn("album");
    newDataset.addColumn("ano_lancamento");
    newDataset.addColumn("tem_videoclipe");

    newDataset.addRow(new Array("CRAZY", "Crazy In Love", "Dangerously in Love", "2003", "Sim"));
    newDataset.addRow(new Array("HALO", "Halo", "I Am... Sasha Fierce", "2008", "Sim"));
    newDataset.addRow(new Array("SINGLE", "Single Ladies (Put a Ring on It)", "I Am... Sasha Fierce", "2008", "Sim"));
    newDataset.addRow(new Array("FORM", "Formation", "Lemonade", "2016", "Sim"));
    newDataset.addRow(new Array("RUN", "Run the World (Girls)", "4", "2011", "Sim"));
    newDataset.addRow(new Array("SAND", "Sandcastles", "Lemonade", "2016", "Sim"));
    newDataset.addRow(new Array("LISTEN", "Listen", "Dreamgirls: The Soundtrack", "2006", "Sim"));
    newDataset.addRow(new Array("FREEDOM", "Freedom (feat. Kendrick Lamar)", "Lemonade", "2016", "Não"));

    return newDataset;

}


function onMobileSync(user) {

}