import "./App.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { EnquetePage } from "./components/Enquete";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <EnquetePage />
    </QueryClientProvider>
  );
}

export default App;
