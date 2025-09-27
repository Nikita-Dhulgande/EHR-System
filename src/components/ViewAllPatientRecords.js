import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Web3 from "web3";
import PatientRegistration from "../build/contracts/PatientRegistration.json";
import DoctorForm from "../build/contracts/DoctorForm.json";
import NavBar_Logout from "./NavBar_Logout";

const PatientPrescriptions = () => {
  const { hhNumber } = useParams();
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const cancelOperation = () => {
    navigate(-1);
  };

  useEffect(() => {
    const fetchPrescriptions = async () => {
      try {
        const web3 = new Web3(window.ethereum);
        await window.ethereum.enable();

        const networkId = await web3.eth.net.getId();

        // Get PatientRegistration contract
        const prNetwork = PatientRegistration.networks[networkId];
        const patientContract = new web3.eth.Contract(
          PatientRegistration.abi,
          prNetwork.address
        );

        // Get patient address using hhNumber
        const patientDetails = await patientContract.methods
          .getPatientDetails(hhNumber)
          .call();
        const patientAddress = patientDetails[0];

        // Get DoctorForm contract
        const dfNetwork = DoctorForm.networks[networkId];
        const doctorContract = new web3.eth.Contract(
          DoctorForm.abi,
          dfNetwork.address
        );

        // Call getAllRecordsOfPatient
        const result = await doctorContract.methods
          .getAllRecordsOfPatient(patientAddress)
          .call({ from: patientAddress });

        const formatted = result.map((rec) => ({
          recordId: rec.recordId,
          patientName: rec.patientName,
          doctorAddress: rec.doctorAddress,
          gender: rec.gender,
          diagnosis: rec.diagnosis,
          prescription: rec.prescription,
        }));

        setRecords(formatted);
      } catch (err) {
        setError("Error fetching prescriptions: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPrescriptions();
  }, [hhNumber]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <>
      <NavBar_Logout></NavBar_Logout>
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Patient Prescriptions</h2>
        {records.length === 0 ? (
          <p>No prescriptions found.</p>
        ) : (
          <ul className="space-y-4">
            {records.map((rec, index) => (
              <li key={index} className="p-4 border rounded-lg shadow">
                <p>
                  <strong>Record ID:</strong> {rec.recordId}
                </p>
                <p>
                  <strong>Patient Name:</strong> {rec.patientName}
                </p>
                <p>
                  <strong>Doctor Address:</strong> {rec.doctorAddress}
                </p>
                <p>
                  <strong>Gender:</strong> {rec.gender}
                </p>
                <p>
                  <strong>Diagnosis:</strong> {rec.diagnosis}
                </p>
                <p>
                  <strong>Prescription:</strong> {rec.prescription}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <center>
        <button
          type="button"
          onClick={cancelOperation}
          className="px-20 py-5 bg-sky-500 text-white font-bold text-lg rounded-lg cursor-pointer transition-transform transition-colors duration-300 ease-in hover:bg-teal-600 active:bg-teal-700"
        >
          Back
        </button>
      </center>
    </>
  );
};

export default PatientPrescriptions;
