
function GenerateCards(order) {
    // Primszámnak kell lennie 
    if (order !== 5 && order !== 7 && order !== 3) {
        console.error("Csak 3-as, 5-ös vagy 7-es szint engedélyezett!");
        return;
    }

    let pakli = [];
    let elso = [];

    // elso kartya
    for (let i = 0; i <= order; i++) {
        elso.push(i);
    }

    pakli.push(elso);

    let kov = order + 1;

    // 1,2,3 oszlop
    for(let j = 0; j < order; j++) {
        let uj = [0]
        for (let k = 0; k < order; k++) {
            uj.push(kov);
            kov++;
        }
        pakli.push(uj);
    }


    // affin sik kartyai 
    for (let i = 1; i <= order; i++) { //kezdo szam
        let irany = i - 1; //ha 0 akkor egyenesen le, ha 1 akkor jobbra 1-et, ha 2 akkor jobbra 2-t, stb

        for (let oszlop = 0; oszlop < order; oszlop++) { 
            let uj = [i];

            for (let sor = 0; sor < order; sor++) { 
                let AktualisOszlop = (oszlop + sor * irany) % order; //%, hogy ne legyen nagyobb mint order
                let szimbolum = (order + 1) + (order * sor) + AktualisOszlop;
                uj.push(szimbolum);
            }

            pakli.push(uj);
        }
    }
    return pakli;
}

console.log(GenerateCards(7));