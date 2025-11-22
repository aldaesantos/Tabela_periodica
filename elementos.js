const elementos_tabela_periodica = [
    {
        "id": 1,
        "nome": "Hidrogênio",
        "simbolo": "H",
        "numero_atomico": 1,
        "massa_atomica": 1.008,
        "grupo": 1,
        "periodo": 1,
        "familia": "Não-Metal"
    },
    {
        "id": 2,
        "nome": "Hélio",
        "simbolo": "He",
        "numero_atomico": 2,
        "massa_atomica": 4.0026,
        "grupo": 18,
        "periodo": 1,
        "familia": "Gás Nobre"
    },
    {
        "id": 3,
        "nome": "Lítio",
        "simbolo": "Li",
        "numero_atomico": 3,
        "massa_atomica": 6.94,
        "grupo": 1,
        "periodo": 2,
        "familia": "Metal Alcalino"
    },
    {
        "id": 4,
        "nome": "Berílio",
        "simbolo": "Be",
        "numero_atomico": 4,
        "massa_atomica": 9.0122,
        "grupo": 2,
        "periodo": 2,
        "familia": "Metal Alcalino Terroso"
    },
    {
        "id": 5,
        "nome": "Boro",
        "simbolo": "B",
        "numero_atomico": 5,
        "massa_atomica": 10.81,
        "grupo": 13,
        "periodo": 2,
        "familia": "Semimetal"
    },
    {
        "id": 6,
        "nome": "Carbono",
        "simbolo": "C",
        "numero_atomico": 6,
        "massa_atomica": 12.011,
        "grupo": 14,
        "periodo": 2,
        "familia": "Não-Metal"
    },
    {
        "id": 7,
        "nome": "Nitrogênio",
        "simbolo": "N",
        "numero_atomico": 7,
        "massa_atomica": 14.007,
        "grupo": 15,
        "periodo": 2,
        "familia": "Não-Metal"
    },
    {
        "id": 8,
        "nome": "Oxigênio",
        "simbolo": "O",
        "numero_atomico": 8,
        "massa_atomica": 15.999,
        "grupo": 16,
        "periodo": 2,
        "familia": "Não-Metal"
    },
    {
        "id": 9,
        "nome": "Flúor",
        "simbolo": "F",
        "numero_atomico": 9,
        "massa_atomica": 18.998,
        "grupo": 17,
        "periodo": 2,
        "familia": "Halogênio"
    },
    {
        "id": 10,
        "nome": "Néon",
        "simbolo": "Ne",
        "numero_atomico": 10,
        "massa_atomica": 20.18,
        "grupo": 18,
        "periodo": 2,
        "familia": "Gás Nobre"
    },
    {
        "id": 11,
        "nome": "Sódio",
        "simbolo": "Na",
        "numero_atomico": 11,
        "massa_atomica": 22.99,
        "grupo": 1,
        "periodo": 3,
        "familia": "Metal Alcalino"
    },
    {
        "id": 12,
        "nome": "Magnésio",
        "simbolo": "Mg",
        "numero_atomico": 12,
        "massa_atomica": 24.305,
        "grupo": 2,
        "periodo": 3,
        "familia": "Metal Alcalino Terroso"
    },
    {
        "id": 13,
        "nome": "Alumínio",
        "simbolo": "Al",
        "numero_atomico": 13,
        "massa_atomica": 26.982,
        "grupo": 13,
        "periodo": 3,
        "familia": "Outro Metal"
    },
    {
        "id": 14,
        "nome": "Silício",
        "simbolo": "Si",
        "numero_atomico": 14,
        "massa_atomica": 28.085,
        "grupo": 14,
        "periodo": 3,
        "familia": "Semimetal"
    },
    {
        "id": 15,
        "nome": "Fósforo",
        "simbolo": "P",
        "numero_atomico": 15,
        "massa_atomica": 30.974,
        "grupo": 15,
        "periodo": 3,
        "familia": "Não-Metal"
    },
    {
        "id": 16,
        "nome": "Enxofre",
        "simbolo": "S",
        "numero_atomico": 16,
        "massa_atomica": 32.06,
        "grupo": 16,
        "periodo": 3,
        "familia": "Não-Metal"
    },
    {
        "id": 17,
        "nome": "Cloro",
        "simbolo": "Cl",
        "numero_atomico": 17,
        "massa_atomica": 35.45,
        "grupo": 17,
        "periodo": 3,
        "familia": "Halogênio"
    },
    {
        "id": 18,
        "nome": "Argônio",
        "simbolo": "Ar",
        "numero_atomico": 18,
        "massa_atomica": 39.948,
        "grupo": 18,
        "periodo": 3,
        "familia": "Gás Nobre"
    },
    {
        "id": 19,
        "nome": "Potássio",
        "simbolo": "K",
        "numero_atomico": 19,
        "massa_atomica": 39.098,
        "grupo": 1,
        "periodo": 4,
        "familia": "Metal Alcalino"
    },
    {
        "id": 20,
        "nome": "Cálcio",
        "simbolo": "Ca",
        "numero_atomico": 20,
        "massa_atomica": 40.078,
        "grupo": 2,
        "periodo": 4,
        "familia": "Metal Alcalino Terroso"
    },
    {
        "id": 21,
        "nome": "Escândio",
        "simbolo": "Sc",
        "numero_atomico": 21,
        "massa_atomica": 44.956,
        "grupo": 3,
        "periodo": 4,
        "familia": "Metal de Transição"
    },
    {
        "id": 22,
        "nome": "Titânio",
        "simbolo": "Ti",
        "numero_atomico": 22,
        "massa_atomica": 47.867,
        "grupo": 4,
        "periodo": 4,
        "familia": "Metal de Transição"
    },
    {
        "id": 23,
        "nome": "Vanádio",
        "simbolo": "V",
        "numero_atomico": 23,
        "massa_atomica": 50.942,
        "grupo": 5,
        "periodo": 4,
        "familia": "Metal de Transição"
    },
    {
        "id": 24,
        "nome": "Crômio",
        "simbolo": "Cr",
        "numero_atomico": 24,
        "massa_atomica": 51.996,
        "grupo": 6,
        "periodo": 4,
        "familia": "Metal de Transição"
    },
    {
        "id": 25,
        "nome": "Manganês",
        "simbolo": "Mn",
        "numero_atomico": 25,
        "massa_atomica": 54.938,
        "grupo": 7,
        "periodo": 4,
        "familia": "Metal de Transição"
    },
    {
        "id": 26,
        "nome": "Ferro",
        "simbolo": "Fe",
        "numero_atomico": 26,
        "massa_atomica": 55.845,
        "grupo": 8,
        "periodo": 4,
        "familia": "Metal de Transição"
    },
    {
        "id": 27,
        "nome": "Cobalto",
        "simbolo": "Co",
        "numero_atomico": 27,
        "massa_atomica": 58.933,
        "grupo": 9,
        "periodo": 4,
        "familia": "Metal de Transição"
    },
    {
        "id": 28,
        "nome": "Níquel",
        "simbolo": "Ni",
        "numero_atomico": 28,
        "massa_atomica": 58.693,
        "grupo": 10,
        "periodo": 4,
        "familia": "Metal de Transição"
    },
    {
        "id": 29,
        "nome": "Cobre",
        "simbolo": "Cu",
        "numero_atomico": 29,
        "massa_atomica": 63.546,
        "grupo": 11,
        "periodo": 4,
        "familia": "Metal de Transição"
    },
    {
        "id": 30,
        "nome": "Zinco",
        "simbolo": "Zn",
        "numero_atomico": 30,
        "massa_atomica": 65.38,
        "grupo": 12,
        "periodo": 4,
        "familia": "Metal de Transição"
    },
    {
        "id": 31,
        "nome": "Gálio",
        "simbolo": "Ga",
        "numero_atomico": 31,
        "massa_atomica": 69.723,
        "grupo": 13,
        "periodo": 4,
        "familia": "Outro Metal"
    },
    {
        "id": 32,
        "nome": "Germânio",
        "simbolo": "Ge",
        "numero_atomico": 32,
        "massa_atomica": 72.63,
        "grupo": 14,
        "periodo": 4,
        "familia": "Semimetal"
    },
    {
        "id": 33,
        "nome": "Arsênio",
        "simbolo": "As",
        "numero_atomico": 33,
        "massa_atomica": 74.922,
        "grupo": 15,
        "periodo": 4,
        "familia": "Semimetal"
    },
    {
        "id": 34,
        "nome": "Selênio",
        "simbolo": "Se",
        "numero_atomico": 34,
        "massa_atomica": 78.971,
        "grupo": 16,
        "periodo": 4,
        "familia": "Não-Metal"
    },
    {
        "id": 35,
        "nome": "Bromo",
        "simbolo": "Br",
        "numero_atomico": 35,
        "massa_atomica": 79.904,
        "grupo": 17,
        "periodo": 4,
        "familia": "Halogênio"
    },
    {
        "id": 36,
        "nome": "Criptônio",
        "simbolo": "Kr",
        "numero_atomico": 36,
        "massa_atomica": 83.798,
        "grupo": 18,
        "periodo": 4,
        "familia": "Gás Nobre"
    },
    {
        "id": 37,
        "nome": "Rubídio",
        "simbolo": "Rb",
        "numero_atomico": 37,
        "massa_atomica": 85.468,
        "grupo": 1,
        "periodo": 5,
        "familia": "Metal Alcalino"
    },
    {
        "id": 38,
        "nome": "Estrôncio",
        "simbolo": "Sr",
        "numero_atomico": 38,
        "massa_atomica": 87.62,
        "grupo": 2,
        "periodo": 5,
        "familia": "Metal Alcalino Terroso"
    },
    {
        "id": 39,
        "nome": "Ítrio",
        "simbolo": "Y",
        "numero_atomico": 39,
        "massa_atomica": 88.906,
        "grupo": 3,
        "periodo": 5,
        "familia": "Metal de Transição"
    },
    {
        "id": 40,
        "nome": "Zircônio",
        "simbolo": "Zr",
        "numero_atomico": 40,
        "massa_atomica": 91.224,
        "grupo": 4,
        "periodo": 5,
        "familia": "Metal de Transição"
    },
    {
        "id": 41,
        "nome": "Nióbio",
        "simbolo": "Nb",
        "numero_atomico": 41,
        "massa_atomica": 92.906,
        "grupo": 5,
        "periodo": 5,
        "familia": "Metal de Transição"
    },
    {
        "id": 42,
        "nome": "Molibdênio",
        "simbolo": "Mo",
        "numero_atomico": 42,
        "massa_atomica": 95.96,
        "grupo": 6,
        "periodo": 5,
        "familia": "Metal de Transição"
    },
    {
        "id": 43,
        "nome": "Tecnécio",
        "simbolo": "Tc",
        "numero_atomico": 43,
        "massa_atomica": 98.0,
        "grupo": 7,
        "periodo": 5,
        "familia": "Metal de Transição"
    },
    {
        "id": 44,
        "nome": "Rutênio",
        "simbolo": "Ru",
        "numero_atomico": 44,
        "massa_atomica": 101.07,
        "grupo": 8,
        "periodo": 5,
        "familia": "Metal de Transição"
    },
    {
        "id": 45,
        "nome": "Ródio",
        "simbolo": "Rh",
        "numero_atomico": 45,
        "massa_atomica": 102.91,
        "grupo": 9,
        "periodo": 5,
        "familia": "Metal de Transição"
    },
    {
        "id": 46,
        "nome": "Paládio",
        "simbolo": "Pd",
        "numero_atomico": 46,
        "massa_atomica": 106.42,
        "grupo": 10,
        "periodo": 5,
        "familia": "Metal de Transição"
    },
    {
        "id": 47,
        "nome": "Prata",
        "simbolo": "Ag",
        "numero_atomico": 47,
        "massa_atomica": 107.87,
        "grupo": 11,
        "periodo": 5,
        "familia": "Metal de Transição"
    },
    {
        "id": 48,
        "nome": "Cádmio",
        "simbolo": "Cd",
        "numero_atomico": 48,
        "massa_atomica": 112.41,
        "grupo": 12,
        "periodo": 5,
        "familia": "Metal de Transição"
    },
    {
        "id": 49,
        "nome": "Índio",
        "simbolo": "In",
        "numero_atomico": 49,
        "massa_atomica": 114.82,
        "grupo": 13,
        "periodo": 5,
        "familia": "Outro Metal"
    },
    {
        "id": 50,
        "nome": "Estanho",
        "simbolo": "Sn",
        "numero_atomico": 50,
        "massa_atomica": 118.71,
        "grupo": 14,
        "periodo": 5,
        "familia": "Outro Metal"
    },
    {
        "id": 51,
        "nome": "Antimônio",
        "simbolo": "Sb",
        "numero_atomico": 51,
        "massa_atomica": 121.76,
        "grupo": 15,
        "periodo": 5,
        "familia": "Semimetal"
    },
    {
        "id": 52,
        "nome": "Telúrio",
        "simbolo": "Te",
        "numero_atomico": 52,
        "massa_atomica": 127.6,
        "grupo": 16,
        "periodo": 5,
        "familia": "Semimetal"
    },
    {
        "id": 53,
        "nome": "Iodo",
        "simbolo": "I",
        "numero_atomico": 53,
        "massa_atomica": 126.9,
        "grupo": 17,
        "periodo": 5,
        "familia": "Halogênio"
    },
    {
        "id": 54,
        "nome": "Xenônio",
        "simbolo": "Xe",
        "numero_atomico": 54,
        "massa_atomica": 131.29,
        "grupo": 18,
        "periodo": 5,
        "familia": "Gás Nobre"
    },
    {
        "id": 55,
        "nome": "Césio",
        "simbolo": "Cs",
        "numero_atomico": 55,
        "massa_atomica": 132.91,
        "grupo": 1,
        "periodo": 6,
        "familia": "Metal Alcalino"
    },
    {
        "id": 56,
        "nome": "Bário",
        "simbolo": "Ba",
        "numero_atomico": 56,
        "massa_atomica": 137.33,
        "grupo": 2,
        "periodo": 6,
        "familia": "Metal Alcalino Terroso"
    },
    {
        "id": 57,
        "nome": "Lantânio",
        "simbolo": "La",
        "numero_atomico": 57,
        "massa_atomica": 138.91,
        "grupo": 3, // Inicia a série dos Lantanídeos (a ser representada separadamente)
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 58,
        "nome": "Cério",
        "simbolo": "Ce",
        "numero_atomico": 58,
        "massa_atomica": 140.12,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 59,
        "nome": "Praseodímio",
        "simbolo": "Pr",
        "numero_atomico": 59,
        "massa_atomica": 140.91,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 60,
        "nome": "Neodímio",
        "simbolo": "Nd",
        "numero_atomico": 60,
        "massa_atomica": 144.24,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 61,
        "nome": "Promécio",
        "simbolo": "Pm",
        "numero_atomico": 61,
        "massa_atomica": 145.0,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 62,
        "nome": "Samário",
        "simbolo": "Sm",
        "numero_atomico": 62,
        "massa_atomica": 150.36,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 63,
        "nome": "Európio",
        "simbolo": "Eu",
        "numero_atomico": 63,
        "massa_atomica": 151.96,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 64,
        "nome": "Gadolínio",
        "simbolo": "Gd",
        "numero_atomico": 64,
        "massa_atomica": 157.25,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 65,
        "nome": "Térbio",
        "simbolo": "Tb",
        "numero_atomico": 65,
        "massa_atomica": 158.93,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 66,
        "nome": "Disprósio",
        "simbolo": "Dy",
        "numero_atomico": 66,
        "massa_atomica": 162.5,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 67,
        "nome": "Hólmio",
        "simbolo": "Ho",
        "numero_atomico": 67,
        "massa_atomica": 164.93,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 68,
        "nome": "Érbio",
        "simbolo": "Er",
        "numero_atomico": 68,
        "massa_atomica": 167.26,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 69,
        "nome": "Túlio",
        "simbolo": "Tm",
        "numero_atomico": 69,
        "massa_atomica": 168.93,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 70,
        "nome": "Itérbio",
        "simbolo": "Yb",
        "numero_atomico": 70,
        "massa_atomica": 173.05,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 71,
        "nome": "Lutécio",
        "simbolo": "Lu",
        "numero_atomico": 71,
        "massa_atomica": 174.97,
        "grupo": 3,
        "periodo": 6,
        "familia": "Lantanídeo"
    },
    {
        "id": 72,
        "nome": "Háfnio",
        "simbolo": "Hf",
        "numero_atomico": 72,
        "massa_atomica": 178.49,
        "grupo": 4,
        "periodo": 6,
        "familia": "Metal de Transição"
    },
    {
        "id": 73,
        "nome": "Tântalo",
        "simbolo": "Ta",
        "numero_atomico": 73,
        "massa_atomica": 180.95,
        "grupo": 5,
        "periodo": 6,
        "familia": "Metal de Transição"
    },
    {
        "id": 74,
        "nome": "Tungstênio",
        "simbolo": "W",
        "numero_atomico": 74,
        "massa_atomica": 183.84,
        "grupo": 6,
        "periodo": 6,
        "familia": "Metal de Transição"
    },
    {
        "id": 75,
        "nome": "Rênio",
        "simbolo": "Re",
        "numero_atomico": 75,
        "massa_atomica": 186.21,
        "grupo": 7,
        "periodo": 6,
        "familia": "Metal de Transição"
    },
    {
        "id": 76,
        "nome": "Ósmio",
        "simbolo": "Os",
        "numero_atomico": 76,
        "massa_atomica": 190.23,
        "grupo": 8,
        "periodo": 6,
        "familia": "Metal de Transição"
    },
    {
        "id": 77,
        "nome": "Irídio",
        "simbolo": "Ir",
        "numero_atomico": 77,
        "massa_atomica": 192.22,
        "grupo": 9,
        "periodo": 6,
        "familia": "Metal de Transição"
    },
    {
        "id": 78,
        "nome": "Platina",
        "simbolo": "Pt",
        "numero_atomico": 78,
        "massa_atomica": 195.08,
        "grupo": 10,
        "periodo": 6,
        "familia": "Metal de Transição"
    },
    {
        "id": 79,
        "nome": "Ouro",
        "simbolo": "Au",
        "numero_atomico": 79,
        "massa_atomica": 196.97,
        "grupo": 11,
        "periodo": 6,
        "familia": "Metal de Transição"
    },
    {
        "id": 80,
        "nome": "Mercúrio",
        "simbolo": "Hg",
        "numero_atomico": 80,
        "massa_atomica": 200.59,
        "grupo": 12,
        "periodo": 6,
        "familia": "Metal de Transição"
    },
    {
        "id": 81,
        "nome": "Tálio",
        "simbolo": "Tl",
        "numero_atomico": 81,
        "massa_atomica": 204.38,
        "grupo": 13,
        "periodo": 6,
        "familia": "Outro Metal"
    },
    {
        "id": 82,
        "nome": "Chumbo",
        "simbolo": "Pb",
        "numero_atomico": 82,
        "massa_atomica": 207.2,
        "grupo": 14,
        "periodo": 6,
        "familia": "Outro Metal"
    },
    {
        "id": 83,
        "nome": "Bismuto",
        "simbolo": "Bi",
        "numero_atomico": 83,
        "massa_atomica": 208.98,
        "grupo": 15,
        "periodo": 6,
        "familia": "Outro Metal"
    },
    {
        "id": 84,
        "nome": "Polônio",
        "simbolo": "Po",
        "numero_atomico": 84,
        "massa_atomica": 209.0,
        "grupo": 16,
        "periodo": 6,
        "familia": "Semimetal"
    },
    {
        "id": 85,
        "nome": "Ástato",
        "simbolo": "At",
        "numero_atomico": 85,
        "massa_atomica": 210.0,
        "grupo": 17,
        "periodo": 6,
        "familia": "Halogênio"
    },
    {
        "id": 86,
        "nome": "Radônio",
        "simbolo": "Rn",
        "numero_atomico": 86,
        "massa_atomica": 222.0,
        "grupo": 18,
        "periodo": 6,
        "familia": "Gás Nobre"
    },
    {
        "id": 87,
        "nome": "Frâncio",
        "simbolo": "Fr",
        "numero_atomico": 87,
        "massa_atomica": 223.0,
        "grupo": 1,
        "periodo": 7,
        "familia": "Metal Alcalino"
    },
    {
        "id": 88,
        "nome": "Rádio",
        "simbolo": "Ra",
        "numero_atomico": 88,
        "massa_atomica": 226.0,
        "grupo": 2,
        "periodo": 7,
        "familia": "Metal Alcalino Terroso"
    },
    {
        "id": 89,
        "nome": "Actínio",
        "simbolo": "Ac",
        "numero_atomico": 89,
        "massa_atomica": 227.0,
        "grupo": 3, // Inicia a série dos Actinídeos (a ser representada separadamente)
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 90,
        "nome": "Tório",
        "simbolo": "Th",
        "numero_atomico": 90,
        "massa_atomica": 232.04,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 91,
        "nome": "Protactínio",
        "simbolo": "Pa",
        "numero_atomico": 91,
        "massa_atomica": 231.04,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 92,
        "nome": "Urânio",
        "simbolo": "U",
        "numero_atomico": 92,
        "massa_atomica": 238.03,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 93,
        "nome": "Netúnio",
        "simbolo": "Np",
        "numero_atomico": 93,
        "massa_atomica": 237.0,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 94,
        "nome": "Plutônio",
        "simbolo": "Pu",
        "numero_atomico": 94,
        "massa_atomica": 244.0,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 95,
        "nome": "Amerício",
        "simbolo": "Am",
        "numero_atomico": 95,
        "massa_atomica": 243.0,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 96,
        "nome": "Cúrio",
        "simbolo": "Cm",
        "numero_atomico": 96,
        "massa_atomica": 247.0,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 97,
        "nome": "Berquélio",
        "simbolo": "Bk",
        "numero_atomico": 97,
        "massa_atomica": 247.0,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 98,
        "nome": "Califórnio",
        "simbolo": "Cf",
        "numero_atomico": 98,
        "massa_atomica": 251.0,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 99,
        "nome": "Einstênio",
        "simbolo": "Es",
        "numero_atomico": 99,
        "massa_atomica": 252.0,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 100,
        "nome": "Férmio",
        "simbolo": "Fm",
        "numero_atomico": 100,
        "massa_atomica": 257.0,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 101,
        "nome": "Mendelévio",
        "simbolo": "Md",
        "numero_atomico": 101,
        "massa_atomica": 258.0,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 102,
        "nome": "Nobélio",
        "simbolo": "No",
        "numero_atomico": 102,
        "massa_atomica": 259.0,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 103,
        "nome": "Laurêncio",
        "simbolo": "Lr",
        "numero_atomico": 103,
        "massa_atomica": 262.0,
        "grupo": 3,
        "periodo": 7,
        "familia": "Actinídeo"
    },
    {
        "id": 104,
        "nome": "Rutherfórdio",
        "simbolo": "Rf",
        "numero_atomico": 104,
        "massa_atomica": 267.0,
        "grupo": 4,
        "periodo": 7,
        "familia": "Metal de Transição"
    },
    {
        "id": 105,
        "nome": "Dúbnio",
        "simbolo": "Db",
        "numero_atomico": 105,
        "massa_atomica": 268.0,
        "grupo": 5,
        "periodo": 7,
        "familia": "Metal de Transição"
    },
    {
        "id": 106,
        "nome": "Seabórgio",
        "simbolo": "Sg",
        "numero_atomico": 106,
        "massa_atomica": 271.0,
        "grupo": 6,
        "periodo": 7,
        "familia": "Metal de Transição"
    },
    {
        "id": 107,
        "nome": "Bóhrio",
        "simbolo": "Bh",
        "numero_atomico": 107,
        "massa_atomica": 272.0,
        "grupo": 7,
        "periodo": 7,
        "familia": "Metal de Transição"
    },
    {
        "id": 108,
        "nome": "Hássio",
        "simbolo": "Hs",
        "numero_atomico": 108,
        "massa_atomica": 270.0,
        "grupo": 8,
        "periodo": 7,
        "familia": "Metal de Transição"
    },
    {
        "id": 109,
        "nome": "Meitnério",
        "simbolo": "Mt",
        "numero_atomico": 109,
        "massa_atomica": 276.0,
        "grupo": 9,
        "periodo": 7,
        "familia": "Metal Desconhecido"
    },
    {
        "id": 110,
        "nome": "Darmstádio",
        "simbolo": "Ds",
        "numero_atomico": 110,
        "massa_atomica": 281.0,
        "grupo": 10,
        "periodo": 7,
        "familia": "Metal Desconhecido"
    },
    {
        "id": 111,
        "nome": "Roentgênio",
        "simbolo": "Rg",
        "numero_atomico": 111,
        "massa_atomica": 280.0,
        "grupo": 11,
        "periodo": 7,
        "familia": "Metal Desconhecido"
    },
    {
        "id": 112,
        "nome": "Copernício",
        "simbolo": "Cn",
        "numero_atomico": 112,
        "massa_atomica": 285.0,
        "grupo": 12,
        "periodo": 7,
        "familia": "Metal de Transição"
    },
    {
        "id": 113,
        "nome": "Nihônio",
        "simbolo": "Nh",
        "numero_atomico": 113,
        "massa_atomica": 286.0,
        "grupo": 13,
        "periodo": 7,
        "familia": "Metal Desconhecido"
    },
    {
        "id": 114,
        "nome": "Fleróvio",
        "simbolo": "Fl",
        "numero_atomico": 114,
        "massa_atomica": 289.0,
        "grupo": 14,
        "periodo": 7,
        "familia": "Outro Metal"
    },
    {
        "id": 115,
        "nome": "Moscóvio",
        "simbolo": "Mc",
        "numero_atomico": 115,
        "massa_atomica": 290.0,
        "grupo": 15,
        "periodo": 7,
        "familia": "Metal Desconhecido"
    },
    {
        "id": 116,
        "nome": "Livermório",
        "simbolo": "Lv",
        "numero_atomico": 116,
        "massa_atomica": 293.0,
        "grupo": 16,
        "periodo": 7,
        "familia": "Metal Desconhecido"
    },
    {
        "id": 117,
        "nome": "Tenessino",
        "simbolo": "Ts",
        "numero_atomico": 117,
        "massa_atomica": 294.0,
        "grupo": 17,
        "periodo": 7,
        "familia": "Halogênio"
    },
    {
        "id": 118,
        "nome": "Oganessônio",
        "simbolo": "Og",
        "numero_atomico": 118,
        "massa_atomica": 294.0,
        "grupo": 18,
        "periodo": 7,
        "familia": "Gás Nobre"
    }
];
