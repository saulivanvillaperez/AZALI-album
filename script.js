function play(albumIndex, cancionIndex) {
  //codigo no optimizado pero fue la unica solución que encontré xd

  const cancion = albums[albumIndex].canciones[cancionIndex];

  if (albumIndex == 0) {
    document.getElementById("videoFrame").src = cancion.link;
  } else if (albumIndex == 1) {
    document.getElementById("videoFrame2").src = cancion.link;
  }
}

const albums = [
  {
    album: "Voices From The True World",
    anio: 2023,
    numCanciones: 6,
    canciones: [
      {
        titulo: "the lying forest",
        link: "https://www.youtube.com/embed/k7bK9qTtg88",
        duracion: "1:16",
      },
      {
        titulo: "echoes of the future",
        link: "https://www.youtube.com/embed/R1EURO8FK_E",
        duracion: "1:36",
      },
      {
        titulo: "armageddon, their reflection",
        link: "https://www.youtube.com/embed/bKnT6UCY4Z0",
        duracion: "1:21",
      },
      {
        titulo: "the point of no return",
        link: "https://www.youtube.com/embed/TyVao--eTkc",
        duracion: "1:26",
      },
      {
        titulo: "EVE'S ALTER EGO",
        link: "https://www.youtube.com/embed/sxY1Y30eLw0",
        duracion: "1:00",
      },
      {
        titulo: "CHAOS KING",
        link: "https://www.youtube.com/embed/OqNMyfVdHVk",
        duracion: "1:21",
      }
    ] // cierre de canciones
  },// cierre primer album

  {
    album: "Voices From The True World II",
    anio: 2023,
    num_canciones: 7,
    canciones: [
      {
        titulo: "no longer human",
        link: "https://www.youtube.com/embed/JZcMiYpR1RE",
        duracion: "1:22",
      },
      {
        titulo: "because one day ill forget it all",
        link: "https://www.youtube.com/embed/TPM4Cz85d_8",
        duracion: "1:04",
      },
      {
        titulo: "one-sided love",
        link: "https://www.youtube.com/embed/jGvtGHPP-Ro",
        duracion: "1:16",
      },
      {
        titulo: "truth, violence, warmth",
        link: "https://www.youtube.com/embed/Y81eMkpveyc",
        duracion: "1:06",
      },
      {
        titulo: "apocalypse lullaby",
        link: "https://www.youtube.com/embed/f66TZ5qpB2c",
        duracion: "1:33",
      },
      {
        titulo: "GIVE ME WINGS",
        link: "https://www.youtube.com/embed/Ci1O0kBLOdQ",
        duracion: "1:04",
      },
      {
        titulo: "BATTLE UNDER A BROKEN SKY",
        link: "https://www.youtube.com/embed/2M9UOPNQkUw",
        duracion: "1:16",
      }
    ]//cierre de array canciones
  }//cierre album
];//cierre array albums