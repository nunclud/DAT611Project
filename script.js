function multiplynumbers(...numbers) {
    return numbers.reduce((product, current) => product * current, 1);
}

console.log(multiplynumbers (2,4,3,5))





//function that makes a remote API call. 
// transforms the retrived data and plot a bar chart and a line chart using tensor flow.js visor->

async function visualizeUserData() {
    // Fetch data from the API
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json();

    // Transform the data
    // - Bar Chart: Name length per user
    // - Line Chart: Name length per company
    const barData = data.map(user => ({
        index: user.username,
        value: user.name.length,
    }));

    const lineData = data.map(user => ({
        x: parseFloat(user.company.name.length),
        y: parseFloat(user.company.name.length),
    }));

    // Sort line data by X to ensure the line doesn't zig-zag backward
    lineData.sort((a, b) => a.x - b.x);

    // 3. Initialize the Visor
    const visor = tfvis.visor();
    
    // 4. Plot the Bar Chart
    const barSurface = { name: 'User Name Lengths', tab: 'Charts' };
    tfvis.render.barchart(barSurface, barData, {
        xLabel: 'Username',
        yLabel: 'Characters in Name',
        height: 300
    });

    // 5. Plot the Line Chart
    const lineSurface = { name: 'Company name length', tab: 'Charts' };
    tfvis.render.linechart(lineSurface, { values: [lineData], series: ['Character lenght'] }, {
        xLabel: 'Company',
        yLabel: 'Character length',
        height: 300
    });
}

// Execute the function
visualizeUserData();