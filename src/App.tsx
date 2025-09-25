import ThemeProvider from "./theme";
import Router from "./routes/Router";

function App() {

  return (
    <ThemeProvider>
      <Router />
    </ThemeProvider>
  );
}

export default App;
