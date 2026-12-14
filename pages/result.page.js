class ResultPage {
  constructor(page) {
    this.page = page;
  }

  async getLowestFlight() {
    const prices = await this.page.$$eval('.price', els =>
      els.map(e => parseInt(e.innerText.replace(/\D/g, '')))
    );

    const names = await this.page.$$eval('.airlineName', els =>
      els.map(e => e.innerText)
    );

    let min = Math.min(...prices);
    let index = prices.indexOf(min);

    console.log("Lowest Price:", min);
    console.log("Flight:", names[index]);
  }
}

module.exports = ResultPage;