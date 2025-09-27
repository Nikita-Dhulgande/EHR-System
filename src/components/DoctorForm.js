import React, { useState, useEffect, useLocation } from "react";
import DoctorForm from "../build/contracts/DoctorForm.json"; // Adjust the path as needed
import DoctorRegistration from "../build/contracts/DoctorRegistration.json";
import PatientRegistration from "../build/contracts/PatientRegistration.json";
import Web3 from "web3"; // Import Web3 here
import { useNavigate, useParams } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import "../big_css/CreateEHR.css";
import NavBar_Logout from "./NavBar_Logout";

const DoctorConsultancy = () => {
  const navigate = useNavigate();
  const { hhNumber, patient_number } = useParams(); // Retrieve account address from URL
  const [web3Instance, setWeb3Instance] = useState(null);
  const [recId, setRecId] = useState("EHR" + uuidv4());
  const [formData, setFormData] = useState({
    patientName: "",
    patientAddress: "", // New field for patient wallet address
    doctorAddress: "",
    gender: "",
    diagnosis: "",
    prescription: "",
  });
  const [errors, setErrors] = useState({
    patientName: "",
    patientAddress: "",
    doctorAddress: "",
    gender: "",
    diagnosis: "",
    prescription: "",
  });

  useEffect(() => {
    connectToMetaMask();
  }, []);

  const connectToMetaMask = async () => {
    try {
      if (window.ethereum) {
        const web3Instance = new Web3(window.ethereum);
        await window.ethereum.enable(); // Request account access
        setWeb3Instance(web3Instance);

        
        const networkId = await web3Instance.eth.net.getId();
        const deployedNetworkDoctorReg = DoctorRegistration.networks[networkId];
        const deployedNetwork = PatientRegistration.networks[networkId];

        if (!deployedNetwork || !deployedNetworkDoctorReg) {
          throw new Error(
            "PatientRegistration OR Doctor Registration contract not found on this network"
          );
        }

        const patientContract = new web3Instance.eth.Contract(
          PatientRegistration.abi,
          deployedNetwork.address
        );

        const doctorContract = new web3Instance.eth.Contract(
          DoctorRegistration.abi,
          deployedNetworkDoctorReg.address
        );

        // Fetch patient details from the smart contract
        let patientData = await patientContract.methods
          .getPatientDetails(patient_number)
          .call();
        
        let doctorData = await doctorContract.methods
          .getDoctorDetails(hhNumber)
          .call();

        setFormData((prevData) => ({
          ...prevData,
          doctorAddress: doctorData[0], // Autofill doctor’s address
          patientAddress: patientData.walletAddress,
          patientName: patientData.name,
          gender: patientData.gender,
        }));

        console.log(formData);
      } else {
        console.error("MetaMask not detected. Please install MetaMask.");
      }
    } catch (error) {
      console.error("Error connecting to MetaMask:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    // Clear error message when user starts typing
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate form fields
    let formValid = true;
    const newErrors = { ...errors };

    if (formData.patientName.trim() === "") {
      newErrors.patientName = "Error Fetching Patient Details";
      formValid = false;
    }
    if (formData.doctorAddress.trim() === "") {
      newErrors.doctorAddress = "Error Fetching Doctor Address";
      formValid = false;
    }
    if (formData.gender.trim() === "") {
      newErrors.gender = "Error Fetching Patient Details";
      formValid = false;
    }
    if (formData.diagnosis.trim() === "") {
      newErrors.diagnosis = "Diagnosis is required";
      formValid = false;
    }
    if (formData.prescription.trim() === "") {
      newErrors.prescription = "Prescription is required";
      formValid = false;
    }

    if (formData.patientAddress.trim() === "") {
      newErrors.patientAddress = "Error Fetching Patient Address";
      formValid = false;
    }

    setErrors(newErrors);

    if (formValid) {
      try {
        const networkId = await web3Instance.eth.net.getId();
        const deployedNetwork = DoctorForm.networks[networkId];
        if (!deployedNetwork) {
          throw new Error("Contract not deployed to this network");
        }

        const accounts = await web3Instance.eth.getAccounts();
        const contract = new web3Instance.eth.Contract(
          DoctorForm.abi,
          deployedNetwork.address
        );
        console.log(formData);
        await contract.methods
          .createEHR(
            recId,
            formData.patientName,
            formData.patientAddress, // Pass patient wallet address
            formData.doctorAddress,
            formData.gender,
            formData.diagnosis,
            formData.prescription
          )
          .send({ from: formData.doctorAddress });

        console.log("EHR created successfully.");
        // Reset the form fields
        setFormData({
          patientName: "",
          doctorAddress: "",
          gender: "",
          diagnosis: "",
          prescription: "",
        });
        const newRecId = "EHR" + uuidv4();
        setRecId(newRecId);
        navigate(-1);
      } catch (error) {
        console.error("EHR creation failed:", error);
      }
    }
  };

  const cancelOperation = async () => {
    try {
      navigate(-1);
    } catch (error) {
      console.error("Error checking permission:", error);
    }
  };

  return (
    <div>
      <NavBar_Logout></NavBar_Logout>
      <div className="bg-gradient-to-r from-white via-sky-200 to-white p-4 sm:p-10 font-mono text-white h-screen flex flex-col justify-center items-center">
        <div className="w-full max-w-2xl">
          <h2 className="text-3xl text-black mb-6 font-bold text-center">
            Consultancy
          </h2>
          <form
            className="bg-white-300 p-6 rounded-lg shadow-lg grid grid-cols-1 sm:grid-cols-2 gap-4"
            onSubmit={handleSubmit}
          >
            <div className="w-full max-w-[300px] overflow-clip text-ellipsisw-full max-w-[300px] break-words p-2 rounded-md">
              <label className="block text-black" htmlFor="recordId">
                Record Id:
              </label>
              <div className="mt-2 p-2 text-black font-bold">
                {recId}
              </div>
            </div>

            <div className="w-full max-w-[300px] overflow-clip text-ellipsisw-full max-w-[300px] break-words p-2 rounded-md">
              <label className="block text-black" htmlFor="recordId">
                Patient Name:
              </label>
              <div className="mt-2 p-2 text-black font-bold">
                {formData.patientName}
              </div>
            </div>

            <div className="w-full max-w-[300px] overflow-clip text-ellipsisw-full max-w-[300px] break-words p-2 rounded-md">
              <label className="block text-black" htmlFor="recordId">
                Doctor Wallet Address:
              </label>
              <div className="mt-2 p-2 text-black font-bold">
                {formData.doctorAddress}
              </div>
            </div>

            <div className="w-full max-w-[300px] overflow-clip text-ellipsisw-full max-w-[300px] break-words p-2 rounded-md">
              <label className="block text-black" htmlFor="recordId">
                Patient Wallet Address:
              </label>
              <div className="mt-2 p-2 text-black font-bold">
                {formData.patientAddress}
              </div>
            </div>

            {/* <div className="w-full max-w-[300px] overflow-clip text-ellipsisw-full max-w-[300px] break-words p-2 rounded-md">
              <label className="block text-black" htmlFor="recordId">
                Gender:
              </label>
              <div className="mt-2 p-2 text-black font-bold">
                {formData.gender}
              </div>
            </div> */}

            <div className="col-span-full">
              <div className="mb-4">
                <label
                  className="block font-bold text-black"
                  htmlFor="diagnosis"
                >
                  Diagnosis:
                </label>
                <textarea
                  type="textarea"
                  id="diagnosis"
                  name="diagnosis"
                  value={formData.diagnosis}
                  onChange={handleInputChange}
                  className="mt-2 p-2 w-full text-black bg-white-700 border border-gray-600 rounded-md transition duration-200"
                ></textarea>
                {errors.diagnosis && (
                  <p className="text-red-500">{errors.diagnosis}</p>
                )}
              </div>

              <div className="mb-4">
                <label
                  className="block font-bold text-black"
                  htmlFor="prescription"
                >
                  Prescription:
                </label>
                <textarea
                  type="text"
                  id="prescription"
                  name="prescription"
                  value={formData.prescription}
                  onChange={handleInputChange}
                  className="mt-2 p-2 w-full text-black bg-white-700 border border-gray-600 rounded-md transition duration-200"
                ></textarea>
                {errors.prescription && (
                  <p className="text-red-500">{errors.prescription}</p>
                )}
              </div>
            </div>

            <div className="col-span-full">
              <center>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-sky-500 text-white font-bold text-lg rounded-lg cursor-pointer mt-3 mr-5 transition-transform transition-background-color duration-300 ease-in hover:bg-gray-400 transform hover:scale-105"
                >
                  Create Record
                </button>
              </center>
            </div>
          </form>
          <center>
            <button
              onClick={cancelOperation}
              className="px-5 py-2.5 bg-sky-500 text-white font-bold text-lg rounded-lg cursor-pointer mt-3 mr-5 transition-transform transition-background-color duration-300 ease-in hover:bg-gray-400 transform hover:scale-105"
            >
              Cancel
            </button>
          </center>
        </div>
      </div>
    </div>
  );
};

export default DoctorConsultancy;
