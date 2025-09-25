import IdeRe from '../assets/Picture/IdeRe.png';
import UMKMCashier from '../assets/Picture/UMKM Cashier.png';
import MusicManagementSystem from '../assets/Picture/Music Management System.png';
import DataAnalysis from '../assets/Picture/Data Analysis.png';
import DropZone from '../assets/Picture/DropZone.png';

import {
	FaPython,
	FaJava,
	FaLaravel,
	FaReact,
} from "react-icons/fa";

export const DataProject = [
    {
        id: 1,
        title: "IdeRe",
        description: "Idea Realize is a crowdfunding platform that connects innovators with investors to provide the funding and resources needed to develop and grow their projects.",
        backgroundImg: IdeRe,
        urldemo: "",
        urlgit: "https://github.com/benbaeyas/Project_IdeRe",
        tech:<FaLaravel/>
    },
    {
        id: 2,
        title: "UMKM Cashier",
        description: "A simple tool for small businesses to track sales and manage their finances more efficiently.",
        backgroundImg: UMKMCashier,
        urldemo: "",
        urlgit: "https://github.com/benbaeyas/Project_program_kasir_sederhana",
        tech:<FaJava/>
    },
    {
        id: 3,
        title: "Music Management System",
        description: "A system for managing your music library, allowing you to keep your collection well-organized and easy to navigate.",
        backgroundImg: MusicManagementSystem,
        urldemo: "",
        urlgit: "https://github.com/benbaeyas/Project_program_Music_Library_Management",
        tech:<FaJava/>

    },
    {
        id: 4,
        title: "Data Analysis of Semarang Tourism",
        description: "An analysis of tourist data to understand visitor behavior and trends in Semarang City.",
        backgroundImg: DataAnalysis,
        urldemo: "https://colab.research.google.com/drive/1ITKT29Wta2nBsNrlNZHRKyTaAQNuWI_t#scrollTo=bMe0c6yeTQtZ",
        urlgit: "",
        tech:<FaPython/>

    },
    {
        id: 5,
        title: "DropZone",
        description: "The marketplace website for items games and top up games for gamers to buy and sell items.",
        backgroundImg: DropZone,
        urldemo: "https://dropzone-marketplace.netlify.app/",
        urlgit: "https://github.com/benbaeyas/Project_Dropzone",
        tech:<FaReact/>
    }
]