export type Mystery = { id: string; titleEn: string; titleSw: string; medEn: string; medSw: string };
export type MysterySet = { id: string; nameEn: string; nameSw: string; dayEn: string; daySw: string; mysteries: Mystery[] };

export const MYSTERY_SETS: MysterySet[] = [
{ id: "joyful", nameEn: "The Joyful Mysteries", nameSw: "Mafumbo ya Furaha", dayEn: "Monday & Saturday", daySw: "Jumatatu na Jumamosi", mysteries: [
{ id: "j1", titleEn: "The Annunciation", titleSw: "Kutangazwa kwa Bikira Maria", medEn: "The Angel Gabriel announces to Mary that she will conceive the Son of God.", medSw: "Malaika Gabrieli amtangazia Maria kwamba atamzaa Mwana wa Mungu." },
{ id: "j2", titleEn: "The Visitation", titleSw: "Kutembelea kwa Bikira Maria", medEn: "Mary visits her cousin Elizabeth.", medSw: "Maria anamtembelea binamu yake Elizabeti." },
{ id: "j3", titleEn: "The Nativity", titleSw: "Kuzaliwa kwa Yesu", medEn: "Jesus is born in Bethlehem.", medSw: "Yesu azaliwa Bethlehemu." },
{ id: "j4", titleEn: "The Presentation", titleSw: "Kuwasilishwa kwa Yesu Hekaluni", medEn: "Mary and Joseph present the child Jesus in the Temple.", medSw: "Maria na Yosefu wanamwasilisha mtoto Yesu Hekaluni." },
{ id: "j5", titleEn: "The Finding in the Temple", titleSw: "Kupatikana kwa Yesu Hekaluni", medEn: "They find Jesus among the teachers.", medSw: "Wanampata Yesu kati ya waalimu." },
]},
{ id: "sorrowful", nameEn: "The Sorrowful Mysteries", nameSw: "Mafumbo ya Huzuni", dayEn: "Tuesday & Friday", daySw: "Jumanne na Ijumaa", mysteries: [
{ id: "s1", titleEn: "The Agony in the Garden", titleSw: "Yesu Kuomba Bustanini", medEn: "Jesus prays in Gethsemane.", medSw: "Yesu anaomba Getsemane." },
{ id: "s2", titleEn: "The Scourging at the Pillar", titleSw: "Yesu Kupigwa Mijeledi", medEn: "Jesus is whipped at the pillar.", medSw: "Yesu anapigwa mijeledi kwenye nguzo." },
{ id: "s3", titleEn: "The Crowning with Thorns", titleSw: "Yesu Kuvikwa Taji la Miiba", medEn: "Soldiers crown Him with thorns.", medSw: "Askari wanamvika taji la miiba." },
{ id: "s4", titleEn: "The Carrying of the Cross", titleSw: "Yesu Kubeba Msalaba", medEn: "Jesus carries the cross to Calvary.", medSw: "Yesu anabeba msalaba hadi Kalvari." },
{ id: "s5", titleEn: "The Crucifixion", titleSw: "Yesu Kusulubiwa", medEn: "Jesus dies on the Cross for our sins.", medSw: "Yesu anakufa msalabani." },
]},
{ id: "glorious", nameEn: "The Glorious Mysteries", nameSw: "Mafumbo ya Utukufu", dayEn: "Wednesday & Sunday", daySw: "Jumatano na Jumapili", mysteries: [
{ id: "g1", titleEn: "The Resurrection", titleSw: "Ufufuo wa Yesu", medEn: "Jesus rises from the dead.", medSw: "Yesu afufuka kutoka kwa wafu." },
{ id: "g2", titleEn: "The Ascension", titleSw: "Kupaa kwa Yesu Mbinguni", medEn: "Jesus ascends to the Father.", medSw: "Yesu anapaa kwa Baba." },
{ id: "g3", titleEn: "The Descent of the Holy Spirit", titleSw: "Kushuka kwa Roho Mtakatifu", medEn: "The Holy Spirit descends at Pentecost.", medSw: "Roho Mtakatifu anashuka siku ya Pentekoste." },
{ id: "g4", titleEn: "The Assumption", titleSw: "Kupalizwa kwa Bikira Maria Mbinguni", medEn: "Mary is taken into heaven.", medSw: "Maria anachukuliwa mbinguni." },
{ id: "g5", titleEn: "The Coronation", titleSw: "Kutawazwa kwa Bikira Maria", medEn: "Mary is crowned Queen.", medSw: "Maria anatawazwa Malkia." },
]},
{ id: "luminous", nameEn: "The Luminous Mysteries", nameSw: "Mafumbo ya Nuru", dayEn: "Thursday", daySw: "Alhamisi", mysteries: [
{ id: "l1", titleEn: "The Baptism of Jesus", titleSw: "Ubatizo wa Yesu", medEn: "Jesus is baptized in the Jordan.", medSw: "Yesu anabatizwa katika Yordani." },
{ id: "l2", titleEn: "The Wedding at Cana", titleSw: "Harusi ya Kana", medEn: "Jesus turns water into wine.", medSw: "Yesu anabadilisha maji kuwa divai." },
{ id: "l3", titleEn: "The Proclamation of the Kingdom", titleSw: "Kuhubiri Ufalme wa Mungu", medEn: "Jesus preaches the Kingdom of God.", medSw: "Yesu anahubiri Ufalme wa Mungu." },
{ id: "l4", titleEn: "The Transfiguration", titleSw: "Kubadilika Sura", medEn: "Jesus face shines like the sun.", medSw: "Uso wa Yesu unang'aa kama jua." },
{ id: "l5", titleEn: "The Institution of the Eucharist", titleSw: "Kuanzisha Ekaristi", medEn: "Jesus gives us His Body and Blood.", medSw: "Yesu anatupatia Mwili na Damu yake." },
]},
];
