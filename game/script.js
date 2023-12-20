async function fetchApi() {
	try {
		const resp = await axios.get(
			"https://db.ygoprodeck.com/api/v7/cardinfo.php"
		);
		console.log(resp);
	} catch (error) {
		throw error;
	}
}
fetchApi();
