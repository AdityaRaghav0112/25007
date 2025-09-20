export const Footer = () => {
  let footerStyle = {
    position: "relative",
    width: "100%",
    top: "71vh",
    border: "2px solid gray"
  }
  return (
    <footer className="bg-dark text-light py-3" style={footerStyle}>
      <p className="text-center">Copyright &copy; URL Shortener.com</p>
    </footer>
  )
}

export default Footer;