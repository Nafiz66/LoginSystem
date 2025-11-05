//Nicht vergessn:
//die befehle:
//  npm -y init  -> Um das node projekt zu initialisieren
//  npm install express  -> Um das express modul zu installieren also das webserver Modul

//Änderungen im package.json:
//  "main": "script.js",  -> Damit wird die hauptdatei definiert
//  "scripts": { "start": "node script.js" }  ->  "start" als Befehl hinzugen nicht ersetzten, damit können wir den server mit dem befehl npm start starten




//Wir brauchen für unseren Server Express
//Express ist ein Framwork für Node.js, mit dem wir Webserver einfach erstellen können

const express = require('express'); //Speichern des Moduls express in der Variable express
const app = express(); //Erstellen einer Express-Anwendung
//Wir rufen hier die Funktion express() auf, das ist eine Funktion des express Moduls die eine Express-Anwendung erstellt
//Alles was wir mit dem Webserver machen wollen, machen wir über die Variable app, egal ob wir Informationen empfangen oder senden wollen
const path = require('path'); //Modul um mit Dateipfaden zu arbeiten
//Das path Modul ist ein in Node.js integriertes Modul, das uns hilft, Dateipfade plattformunabhängig zu handhaben
//Es legt einen Pfad fest anhand des Betriebssystems, z.B. Windows oder Linux. Wir müssen uns also keine Gedanken darüber machen, wie Pfade aufgebaut sind
//Also egal ob /home/user/... oder C:\Users\user\...

const ACCOUNT_FILE = path.join(__dirname, 'accounts.json');
//Hier erstellen wir einen Pfad zur Datei accounts.json
//__dirname ist eine spezielle Variable in Node.js, die den Pfad zum aktuellen Verzeichnis der ausgeführten Datei enthält
//path.join() kombiniert mehrere Pfadsegmente zu einem einzigen Pfad, der für das Betriebssystem korrekt formatiert ist.

app.use(express.static('public'));
//Mit dieser Zeile sagen wir dem Server, dass er statische Dateien (HTML, CSS, JS, Bilder usw.) aus dem Ordner "public" bereitstellen soll
//Wir müssen diesen Ordner natürlich noch erstellen und unsere HTML-Dateien dort hineinlegen

const PORT = process.env.PORT || 3001; //Definieren des Ports auf dem der Server laufen soll
//Wenn die Ip Adresse die Hausnummer ist, dann ist der Port die Das Klingelschild an der Tür
//Wir brauchen unterschiedliche Ports, damit der Computer weiß, welche Anwendung die Daten empfangen soll
//Ein Mailprogramm hört z.B. auf Port 25, ein Webserver auf Port 80 oder 443
//Bedeutet unterschiedliche dienste nutzen unterschiedliche Ports um Daten zu empfangen oder zu senden.

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
//Mit listen() starten wir den Server und sagen ihm, dass er auf dem definierten Port auf Anfragen warten soll
//Die Funktion in listen() ist eine Callback-Funktion, die ausgeführt wird, sobald der Server erfolgreich gestartet wurde
//In diesem Fall geben wir eine Nachricht in der Konsole aus, die uns sagt, dass der Server läuft und auf welchem Port wir ihn erreichen können

//Später schreiben wir process.env.PORT statt PORT damit der Server auch auf Plattformen wie Heroku, Render oder Vercel läuft.
//Also die Betreiber auf dennen wir unseren Server hosten können, stellen uns den Port zur Verfügung über die Umgebungsvariable process.env.PORT