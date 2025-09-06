import React, { useEffect, useState } from 'react';
import '../styles/EmployeeState.css';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import noteicon from '../svg/noteicon.svg';
import AddressProof from '../components/AddressProof';
import NOC from '../components/NOC';
import OfficeCorrespondence from '../components/OfficeCorrespondence';
import { getEmpResourceType } from '../services/apiclient';
import useProofDetailsForm from "../Hooks/useProofDetailsForm";


function EmployeeState({ instanceId, workflowState, setWorkflowState, onSubmit }) {
  const MEmpID = 16843; // ✅ Static Employee ID
  const [isEligible, setIsEligible] = useState(null);
  const [error, setError] = useState("");

  const {
    letterTypes,
    letterType,
    setLetterType,
    addressType,
    setAddressType,
    reason,
    setReason,
    comment,
    setComment,
    permanentAddress,
    setPermanentAddress,
    currentAddress,
    setCurrentAddress,
    nocFromDate,
    setNocFromDate,
    nocToDate,
    setNocToDate,
    officeAddress,
    setOfficeAddress,
    isSubmitting,
    handleLetterTypeChange,
    handleSubmit,
  } = useProofDetailsForm({ instanceId, onSubmit });


  useEffect(() => {
    async function fetchResourceType() {
      try {
        const resourceType = await getEmpResourceType(MEmpID);
        console.log("Resource Type:", resourceType);

        if (resourceType === 1) {
          setIsEligible(true);
        } else {
          setIsEligible(false);
          alert("You are not eligible to apply for the letter.");
        }
      } catch (err) {
        setError("Failed to load resource type.");
        console.error(err);
      }
    }

    fetchResourceType();
  }, []);


  return (
    <>
      {/* Confidentiality Pledge Section */}
      <div className="confidentiality-section">
        <div className="confidentiality-content">
          <div className="confidentiality-header">
            <h3>CONFIDENTIALITY PLEDGE</h3>
            <p className="confidentiality-subtitle">(for Executive or Employee handling Korean national core technology)</p>
          </div>
          
          <div className="confidentiality-text">
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
            
            <p>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.</p>
            
            <p>The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.</p>
            
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).</p>
            
            <p>200 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.</p>
            
            <p>The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.</p>
          </div>
        </div>
        
        <div className="confidentiality-checkbox">
          <label className="checkbox-container">
            <input type="checkbox" />
            <span className="checkmark"></span>
            I hereby Confirm and Sign the oath after I have carefully read the contents of the Oath before signing it.
          </label>
        </div>
      </div>
      
      {/* Conditional Sections */}
      {letterType === 'Address Proof' && (
        <AddressProof
          permanentAddress={permanentAddress}
          setPermanentAddress={setPermanentAddress}
          currentAddress={currentAddress}
          setCurrentAddress={setCurrentAddress}
          addressType={addressType}
          setAddressType={setAddressType}
        />
      )}
      {letterType === 'No Objection Certificate' && <NOC />}
      {letterType === 'Office Correspondence Letter' && (
        <OfficeCorrespondence
          officeAddress={officeAddress}
          setOfficeAddress={setOfficeAddress}
        />
      )}



      {/* View Policies */}
      <div className="view-policies">
        <DescriptionOutlinedIcon className="policy-icon" />
        <a href="#" className="policy-link">
          View Policies
        </a>
      </div>
    </>
  );
}


export default EmployeeState;
