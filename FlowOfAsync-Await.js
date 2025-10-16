function fetchData() {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				resolve('data feteched successfully!');
			}, 2000);
		});
	}
		
	async function getData() {
		try {
			const data = await fetchData();
			console.log(data);
		} catch (error) {
			console.log(error.message);
		}
	}
	getData();