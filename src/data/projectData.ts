import resoundLayout from "../assets/ResoundLayout.png"
import pianoPic from "../assets/SensoryPiano.jpeg"
import LpdDbPage from "../assets/LpdDbPage.png"

export default [
    {
        slug: "resound-control",
        img: {
            src: resoundLayout,
            alt: "A screenshot of Resound Control, an audio mixer control application developed by Justus Blanchard"
        },
        title: "RESOUND CONTROL",
        snippet: `An audio mixer control surface developed with simplicity and 
                      functionality in mind. This application is made for volunteer
                      audio engineers needing real-time remote control over their 
                      digital mixer. It features a modular UI, allowing for preset
                      layouts and customization.`,
        skills: "Java, Typescript, React, Websockets",
        repo: "https://github.com/JustBland/mixer-control-software",
        problem: `During a live event, volunteer audio engineers may need to adjust 
                    the mix from somewhere other than the console. When a mic needs 
                    a quick level adjustment, the controls they use most should be 
                    easy to find.`,
        solution: `Resound Control is a modular mixer interface designed for real-time 
                    remote control. Operators can start with a preset layout or arrange 
                    modules such as channel selection, faders, and EQ to keep their 
                    most-used controls within reach.`
    },
    {
        slug: "sensory-piano",
        title: "SENSORY PIANO",
        img: {
            src: pianoPic,
            alt: "Photo of the Sensory Piano, a small black piano prototype against a presentation backdrop"
        },
        snippet: `A custom-built accessible piano for the hearing-impaired
                      using the combined power of a Raspberry Pi and 
                      microcontroller. Each key is configured to vibrate a
                      specific frequency cooresponding to its respective note,
                      allowing music to be felt through an individual's fingers.`,
        skills: "Python, Raspberry Pi, Microcontrollers",
        problem: `A traditional piano communicates pitch through sound. For deaf 
                    and hard-of-hearing players, that can make it difficult to 
                    tell which note a key produces by sound alone.`,
        solution: `The Sensory Piano prototype uses a Raspberry Pi and a microcontroller 
                    to give each key a vibration frequency corresponding to its note. 
                    When players press a key, they can feel that note's vibration 
                    through their fingertips`
    },
    {
        slug: "lpd-database",
        img: {
            src: LpdDbPage,
            alt: "A screenshot of the LPD Database App, showing input fields and evidence ",
        },
        title: "LPD DATABASE APP",
        snippet: `A hypothetical police department database application. 
                    Built for DBMS class, this app showcases CRUD functionality. 
                    It pulls records from a MariaDB database initialized using an
                    SQL script provided in the source code.`,
        skills: "Typescript, Node.js, SQL, MariaDB",
        repo: "https://github.com/JustBland/lpd-database-app",
        problem: `For our database systems course, we modeled how a fictional police 
                    department could manage records such as evidence and personnel positions. 
                    We needed a way for users to look up and maintain those records without 
                    writing SQL for each task.`,
        solution: `Our team built a web interface backed by a Node.js API and a MariaDB database. 
                    Users can browse, add, edit, and delete records through the app. 
                    The repository includes a SQL script that creates and populates 
                    the database so others can run the project locally.`
    }
]