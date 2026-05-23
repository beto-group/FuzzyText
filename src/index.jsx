export default async function render(dc, props) {
    const { default: App } = await dc.require(dc.resolvePath("FUZZY TEXT/src/App.jsx"));
    return <App {...props} />;
}
