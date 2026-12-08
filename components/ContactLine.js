export default function ContactLine() {
  return (
    <p className="contact-line">
      <span className="contact-label">Contact</span>
      {" · "}
      <i>adrivcc</i>
      <span className="mail-mark">
        <img className="mail-symbol" src="/imgs/at-symbol.png" alt="@" />
      </span>
      <i>gmail</i>
      <span className="mail-mark">
        <img className="mail-symbol" src="/imgs/dot-symbol.png" alt="." />
      </span>
      <i>com</i>
    </p>
  );
}
