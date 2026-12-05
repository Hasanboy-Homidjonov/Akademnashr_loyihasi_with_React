import Navbar from "./Navbar"
function Header() {
  return (
    <>
    <Navbar></Navbar>
      <div className="header">
        <div className="container header-section">
          <div className="text">
            <div className="line"></div>
            <h1>Pythonda dasturlash
              asoslari
            </h1>
            <p>
              Dasturlash asoslariga oid o‘zbek tilidagi ilk eng mukammal qo‘llanma. Kitobning har bir bo‘limi uchun maxsus video darslar yozilgan bo‘lib, ularga kitobda ko‘rsatilgan QR kod orqali o‘tish mumkin.
            </p>
            <button>Buyurtma berish</button>
          </div>
          <div className="img">
            <img src="python-book@2x.png" alt="Rasm bor" />
          </div>
        </div>
      </div>
    </>
  )
}

export default Header
