/**
 * @returns {Object}
 */
const fetchQuote = async() => {
    
    const res = await fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
    const data = await res.json();

   
    return data;
}

/**
 * 
 * @param {HTMLDivElement} element 
 */

export const BreakingBadApp = async (element) => {

    document.querySelector('#app-title').innerHTML = 'Breaking Bad Characters'
    element.innerHTML = `loading...`;
    await fetchQuote();

    const quoteLabel = document.createElement('blockquote');
    const authorLabel = document.createElement('h3');
    const nextQuoteButton = document.createElement('button');
    nextQuoteButton.innerText = 'Next Quote';

    const renderQuote = (dat ) => {
        quoteLabel.innerHTML = dat.abilities[0].ability.name; 
        authorLabel.innerHTML = dat.stats[0].stat.name + ': ' + dat.stats[0].base_stat;
        element.replaceChildren ( quoteLabel, authorLabel, nextQuoteButton );
    }

    //añadir listener 
    nextQuoteButton.addEventListener('click', async() => {
        element.innerHTML = 'loading...';
        const quote = await fetchQuote();
        renderQuote(quote);
    });

    fetchQuote()
        .then(renderQuote);
}