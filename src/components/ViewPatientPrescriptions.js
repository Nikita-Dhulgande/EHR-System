import React, { useState, useEffect } from "react";
import Web3 from "web3";
import { useParams, useNavigate } from "react-router-dom";
import NavBar_Logout from "./NavBar_Logout";
import PatientRegistration from "../build/contracts/PatientRegistration.json";
import DoctorRegistration from "../build/contracts/DoctorRegistration.json";
import DoctorForm from "../build/contracts/DoctorForm.json";

const ViewPrescriptions = () => {
  const { hhNumber, patient_number } = useParams(); // Get patient ID from URL
  const navigate = useNavigate();

  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [prescriptions, setPrescriptions] = useState([
    {
      recordId: "",
      patientName: "",
      patientAddress: "",
      doctorAddress: "",
      gender: "",
      diagnosis: "",
      prescription: "",
    },
  ]);
  const [error, setError] = useState(null);
  const [currentAccount, setCurrentAccount] = useState("");

  useEffect(() => {
    const init = async () => {
      if (window.ethereum) {
        try {
          
          const web3Instance = new Web3(window.ethereum);
          setWeb3(web3Instance);

          // Get user's wallet address
          const accounts = await web3Instance.eth.requestAccounts();
          
          setCurrentAccount(accounts[0]); // Set the currently connected doctor
          const networkId = await web3Instance.eth.net.getId();


          const deployedNetworkDoctor = DoctorForm.networks[networkId];
          const deployedNetworkPatient = PatientRegistration.networks[networkId];
          const deployedNetworkDoctorRegistration = DoctorRegistration.networks[networkId];
          if (!deployedNetworkPatient || !deployedNetworkDoctor || !deployedNetworkDoctorRegistration) {
            console.error(
              "PatientRegistration contract not deployed on this network!"
            );
            setError("Patient Registration contract not found.");
            return;
          }

          const patientContract = new web3Instance.eth.Contract(
            PatientRegistration.abi,
            deployedNetworkPatient.address
          );

          const doctorContract = new web3Instance.eth.Contract(
            DoctorForm.abi,
            deployedNetworkDoctor.address
          );

          const doctorRegistrationContract = new web3Instance.eth.Contract(
            DoctorRegistration.abi,
            deployedNetworkDoctorRegistration.address
          );

          setContract(patientContract);

          // ✅ Fetch Patient Details
          const patientDetails = await patientContract.methods
            .getPatientDetails(patient_number)
            .call();
          const patientAddress = patientDetails[0];

          // fetch doctor details
          const doctorDetails = await doctorRegistrationContract.methods
            .getDoctorDetails(hhNumber)
            .call();
          const doctorAddress = doctorDetails[0];

          // ✅ Fetch Patient's Medical Records from DoctorForm contract
          const result = await doctorContract.methods
            .getPatientRecords(doctorAddress, patientAddress)
            .call({ from: doctorAddress });

          const formattedPrescriptions = result.map((record) => ({
            recordId: record[0], // Unique ID for the record
            patientName: record[1], // Patient's name
            patientAddress: record[2], // Patient's blockchain address
            doctorAddress: record[3], // Doctor's blockchain address
            gender: record[4], // Gender
            diagnosis: record[5], // Diagnosis
            prescription: record[6], // Prescription details
          }));

          setPrescriptions(formattedPrescriptions);
        } catch (error) {
          console.error("Error fetching prescriptions:", error);
          setError("Error fetching prescriptions");
        }
      } else {
        setError("Please install MetaMask extension");
      }
    };

    init();
  }, [hhNumber]);

  const goBack = () => {
    navigate(-1);
  };

  return (
    <div>
      <NavBar_Logout />
      <div className="bg-b to-gray-500 p-4 sm:p-10 font-mono text-white h-30 flex flex-col justify-center items-center">
        <h2 className="text-2xl sm:text-4xl font-bold mb-6">
          Patient's Prescriptions
        </h2>
        {error && <p className="text-red-500">{error}</p>}
        {prescriptions.length > 0 ? (
          <ul className="text-lg">
            {prescriptions.map((prescription, index) => (
              <li
                key={index}
                className="mb-4 border p-4 rounded-lg bg-gray-800 text-white"
              >
                <p>
                  <strong>Record ID:</strong> {prescription.recordId}
                </p>
                <p>
                  <strong>Patient Name:</strong> {prescription.patientName}
                </p>
                <p>
                  <strong>Diagnosis:</strong> {prescription.diagnosis}
                </p>
                <p>
                  <strong>Prescription:</strong> {prescription.prescription}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No prescriptions found for this patient.</p>
        )}
      </div>
      <div className="flex justify-center">
        <button
          onClick={goBack}
          className="my-2 px-6 py-3 rounded-lg bg-sky-500 hover:bg-gray-600 transition-colors duration-300"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default ViewPrescriptions;
