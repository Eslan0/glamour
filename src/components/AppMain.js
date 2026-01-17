import AppSectionsD from './AppSectionsD';
import AppSlides from './AppSlides';
import '../style/AppMain.scss';

function AppMain() {
  return (
    <main id="main">
      <a id="whatsapp-mobile" href="https://wa.me/559193405570?text=Ol%C3%A1,%20gostaria%20de%20fazer%20um%20pedido"><ion-icon name="logo-whatsapp"></ion-icon></a>
      <AppSlides />
      <AppSectionsD />
    </main>
  );
};

export default AppMain;