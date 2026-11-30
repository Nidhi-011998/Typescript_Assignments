async function getData() {
    console.log("Starting");

    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log("Completed");
}

getData();