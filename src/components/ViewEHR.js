import React, { useEffect, useState } from "react";
import Web3 from "web3";
import { useNavigate, useParams } from "react-router-dom";
import DoctorForm from "../build/contracts/DoctorForm.json";
import DoctorRegistration from "../build/contracts/DoctorRegistration.json";
import NavBar_Logout from "./NavBar_Logout";

const ViewEHR = () => {
    const navigate = useNavigate();
  const { hhNumber } = useParams();
  const [ehrRecords, setEhrRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cancelOperation = () => {
    navigate(-1);
  };

  useEffect(() => {
    const fetchEHRs = async () => {
      try {
        const web3 = new Web3(window.ethereum);
        await window.ethereum.enable();

        const networkId = await web3.eth.net.getId();
        const deployedNetwork = DoctorForm.networks[networkId];
        const deployedNetworkDoctorRegistration = DoctorRegistration.networks[networkId];
        if (!deployedNetwork || !deployedNetworkDoctorRegistration) {
          throw new Error("Contract not deployed on this network");
        }

        const accounts = await web3.eth.getAccounts();

        const contract = new web3.eth.Contract(
          DoctorForm.abi,
          deployedNetwork.address
        );

        const DoctorRegistrationContract = new web3.eth.Contract(
          DoctorRegistration.abi,
          deployedNetworkDoctorRegistration.address
        );

        const doctorDetails = await DoctorRegistrationContract.methods
          .getDoctorDetails(hhNumber)
          .call();
        
        // Fetch all EHR records for the logged-in doctor
        const result = await contract.methods
          .getDoctorRecords()
          .call({ from: doctorDetails[0] });
        console.log(result);
        console.log(doctorDetails[0]);

        // Map fetched data
        const formattedRecords = result.map((record) => ({
          recordId: record.recordId,
          patientName: record.patientName,
          doctorAddress: record.doctorAddress,
          gender: record.gender,
          diagnosis: record.diagnosis,
          prescription: record.prescription,
        }));

        setEhrRecords(formattedRecords);
      } catch (err) {
        setError("Failed to load EHR data: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEHRs();
  }, [hhNumber]);

  return (
    <>
      <NavBar_Logout></NavBar_Logout>
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Electronic Health Records</h2>
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {ehrRecords.length === 0 && !loading && <p>No records found.</p>}

        {ehrRecords.map((record, index) => (
          <div key={index} className="border p-4 mb-4 rounded-lg bg-gray-100">
            <p>
              <strong>Record ID:</strong> {record.recordId}
            </p>
            <p>
              <strong>Patient Name:</strong> {record.patientName}
            </p>
            <p>
              <strong>Gender:</strong> {record.gender}
            </p>
            <p>
              <strong>Diagnosis:</strong> {record.diagnosis}
            </p>
            <p>
              <strong>Prescription:</strong> {record.prescription}
            </p>
          </div>
        ))}
        <center>
          <button
            type="button"
            onClick={cancelOperation}
            className="px-20 py-5 bg-sky-500 text-white font-bold text-lg rounded-lg cursor-pointer transition-transform transition-colors duration-300 ease-in hover:bg-teal-600 active:bg-teal-700"
          >
            Back
          </button>
        </center>
      </div>
    </>
  );
};

export default ViewEHR;
