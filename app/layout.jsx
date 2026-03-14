import "./globals.css";
import Header from "./Header";
import Footer from "./Footer";
import Copy from "./Copy";


export default function RootLayout({ children }) {
  return (
    <html lang="en"> 
    <link href="https://fonts.googleapis.com/css2?family=Karla:ital,wght@0,200..800;1,200..800&display=swap" rel="stylesheet"></link>
      <body className="relative w-screen"  style={{ fontFamily: "Karla"}}>
       <div className="relative h-15 w-full">
          <div className="fixed top-0 w-full">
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
