  function dodaj(wszystkielicznik, produkty, nowyProdukt, setProdukty, setNowyProdukt, setWszystkieLicznik) {
    if(produkty.includes(nowyProdukt)) {
      alert("Ten produkt już jest na liście!");
      return;
    }
    if (nowyProdukt.trim() === "") return; 
    setProdukty([...produkty, nowyProdukt]); 
    setNowyProdukt(""); 
    setWszystkieLicznik(wszystkielicznik + 1);
  }

  export default dodaj;