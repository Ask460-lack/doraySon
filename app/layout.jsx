import "./globals.css";
import Header from "./Header";
import Footer from "./Footer";
import Copy from "./Copy";

export default function RootLayout({ children }) {
  return (
    <html lang="en"> 
      <body className="relative" >
       <div className="relative h-39 w-full">
          <div className="fixed w-full">
            <Header/> 
          </div>
          </div> 
            {children}
          <Footer/>
          <Copy/>
        </body>
    </html>
  );
}
