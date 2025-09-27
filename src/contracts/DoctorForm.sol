// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract DoctorForm {
    struct Record {
        string recordId;
        string patientName;
        address patientAddress;
        address doctorAddress;
        string gender;
        string diagnosis;
        string prescription;
    }

    // Mapping from doctor to their records
    mapping(address => Record[]) private doctorRecords;

    // Mapping from doctor to patient to their records
    mapping(address => mapping(address => Record[])) private patientRecords;

    // ✅ Mapping from patient to all their records (across all doctors)
    mapping(address => Record[]) private allPatientRecords;

    event RecordCreated(
        string recordId,
        string patientName,
        address patientAddress,
        address doctorAddress,
        string gender,
        string diagnosis,
        string prescription
    );

    function createEHR(
        string memory _recordId,
        string memory _patientName,
        address _patientAddress,
        address _doctorAddress,
        string memory _gender,
        string memory _diagnosis,
        string memory _prescription
    ) public {
        Record memory newRecord = Record(
            _recordId,
            _patientName,
            _patientAddress,
            _doctorAddress,
            _gender,
            _diagnosis,
            _prescription
        );

        // Store in doctor-specific records
        doctorRecords[_doctorAddress].push(newRecord);

        // Store in patient-specific records under a particular doctor
        patientRecords[_doctorAddress][_patientAddress].push(newRecord);

        // ✅ Store in global patient records (for viewing all records of a patient)
        allPatientRecords[_patientAddress].push(newRecord);

        emit RecordCreated(
            _recordId,
            _patientName,
            _patientAddress,
            _doctorAddress,
            _gender,
            _diagnosis,
            _prescription
        );
    }

    function getDoctorRecords() public view returns (Record[] memory) {
        return doctorRecords[msg.sender];
    }

    function getPatientRecords(
        address _doctor,
        address _patient
    ) public view returns (Record[] memory) {
        require(
            msg.sender == _doctor || msg.sender == _patient,
            "Access Denied: Only the doctor or patient can view records."
        );
        return patientRecords[_doctor][_patient];
    }

    // ✅ New function to get all records of a patient
    function getAllRecordsOfPatient(
        address _patient
    ) public view returns (Record[] memory) {
        require(
            msg.sender == _patient,
            "Access Denied: Only the patient can view all their records."
        );
        return allPatientRecords[_patient];
    }
}


// Old Code

// contract DoctorForm {
//     struct Record {
//         string recordId;
//         string patientName;
//         address doctorAddress;
//         string gender;
//         string diagnosis;
//         string prescription;
//     }
//     mapping(address => Record[]) private records;

//     function createEHR(
//         string memory _recordId,
//         string memory _patientName,
//         address _doctorAddress,
//         string memory _gender,
//         string memory _diagnosis,
//         string memory _prescription
//     ) public {
//         Record memory newRecord = Record(
//             _recordId,
//             _patientName,
//             _doctorAddress,
//             _gender,
//             _diagnosis,
//             _prescription
//         );
//         records[msg.sender].push(newRecord);
//     }

//     function getRecords() public view returns (Record[] memory) {
//         return records[msg.sender];
//     }
// }
