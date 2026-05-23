const { App } = await dc.require(dc.resolvePath("FUZZY TEXT/src/App.jsx"));

function Index(props) {
    return <App {...props} />;
}

return { Index };
