// Espera a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', function () {
	// Selecciona los inputs y el botón
	const amountInput = document.querySelector('input[placeholder="Enter amount"]');
	const fromCurrencyInput = document.querySelector('input[placeholder="From Currency"]');
	const toCurrencyInput = document.querySelector('input[placeholder="To Currency"]');
	const convertButton = document.querySelector('button');
	const resultParagraph = document.querySelector('p.text-base');

	convertButton.addEventListener('click', async function (e) {
		e.preventDefault();
		const amount = parseFloat(amountInput.value);
		const source_currency = fromCurrencyInput.value.trim();
		const target_currency = toCurrencyInput.value.trim();

		// Validación básica
		if (isNaN(amount) || !source_currency || !target_currency) {
			resultParagraph.textContent = 'Por favor, rellena todos los campos correctamente.';
			return;
		}

		try {
			const response = await fetch('https://cambio-de-divisa.onrender.com/currency/convert-currency', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					amount,
					source_currency,
					target_currency,
				}),
			});

			if (!response.ok) {
				throw new Error('Error en la conversión.');
			}
						const data = await response.json();
						// Mostrar el resultado correctamente según la estructura de la respuesta
						let result = null;
						if (data) {
							if (typeof data === 'number') {
								result = data;
							} else if (data.converted_amount !== undefined) {
								result = data.converted_amount;
							} else if (data.result !== undefined) {
								result = data.result;
							} else if (data.amount !== undefined) {
								result = data.amount;
							}
						}
						if (result !== null) {
							resultParagraph.textContent = `${amount} ${source_currency} = ${result} ${target_currency}`;
						} else {
							resultParagraph.textContent = 'Conversion realizada, pero no se pudo mostrar el resultado.';
						}
		} catch (error) {
			resultParagraph.textContent = 'Error: ' + error.message;
		}
	});
});
