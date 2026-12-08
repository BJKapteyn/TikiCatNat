import { Socials } from "../../General/Socials/Socials";
import "./Footer.css";
1
const Footer = () => {
    return (
        <section className="footer">
            <p className="footer-text">Copywrite © 2023 Tiki Cat Nat. All rights reserved.</p>
            <div className="footer-socials">
                <Socials />
            </div>
        </section>
    );
};

export default Footer;

