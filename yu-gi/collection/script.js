async function allCards() {
	try {
		const res = await axios.get(
			"https://db.ygoprodeck.com/api/v7/cardinfo.php"
		);
		console.log(res.data.data);
	} catch (error) {
		throw error;
	}
}
allCards();
