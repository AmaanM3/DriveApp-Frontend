import { Fragment } from "react";

function StudentFields({ formData, onChange, disabled, profile = false }) {
    const fields = [
        { name: "name", id: profile ? "profile-name" : "name", label: profile ? "Fulde navn" : "Navn", type: "text" },
        { name: "email", id: profile ? "profile-email" : "email", label: "E-mail", type: "email" },
        { name: "phoneNumber", id: profile ? "profile-phone" : "phoneNumber", label: "Telefonnummer", type: "tel" }
    ];

    return fields.map(({ name, id, label, type }) => (
        <Fragment key={name}>
            <label htmlFor={id}>{label}</label>
            <input
                id={id}
                type={type}
                name={name}
                value={formData[name]}
                onChange={onChange}
                disabled={disabled}
                required
            />
        </Fragment>
    ));
}

export default StudentFields;
