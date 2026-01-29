
import MainContent from "@/components/MainContent";
import ShopContextProvider from "@/context/ShopContext";

export default function UserLayout({ children }) {
  return (
    <ShopContextProvider>
      <MainContent>
        {children}
      </MainContent>
    </ShopContextProvider>
  );
}