import { BsTwitterX } from "react-icons/bs";
import { CiFacebook, CiLinkedin } from "react-icons/ci";
import { MdOutlineEmail } from "react-icons/md";
const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-6 gap-8 mb-8">
                    <div className="md:col-span-2">
                        <h2 className="text-2xl font-bold mb-4">CS — Ticket System</h2>
                        <p className="text-gray-400 mb-4 max-w-md">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
                            when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Company</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#" >About Us</a></li>
                            <li><a href="#" >Our Mission</a></li>
                            <li><a href="#" >Contact Saied</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Services</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#" >Products & Services</a></li>
                            <li><a href="#">Customer Stories</a></li>
                            <li><a href="#" >Download Apps</a></li>
                        </ul>
                    </div>


                    <div>
                        <h3 className="text-lg font-semibold mb-4">Information</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#" >Privacy Policy</a></li>
                            <li><a href="#" >Terms & Conditions</a></li>
                            <li><a href="#">Join Us</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Social Links</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#" className="flex items-center gap-1"> <BsTwitterX></BsTwitterX>@CS — Ticket System</a></li>
                            <li><a href="#"className="flex items-center gap-1" ><CiLinkedin></CiLinkedin>@CS — Ticket System</a></li>
                            <li><a href="#" className="flex items-center gap-1"><CiFacebook></CiFacebook>@CS — Ticket System</a></li>
                            <li><a href="#" className="flex items-center gap-1"><MdOutlineEmail></MdOutlineEmail>support@cst.com</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-8">

                    <p className="text-gray-400 text-sm text-center">
                        © 2025 CS — Ticket System. All rights reserved.
                    </p>

                </div>
            </div>
        </footer>
    );
};

export default Footer;