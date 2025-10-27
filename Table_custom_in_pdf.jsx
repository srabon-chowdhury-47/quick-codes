{/* FOR PDFS IN REACT FIXED TABLE - CUSTOM SPACING */}


<table className="client_info">
  <tbody>
    <tr>
      <td style={{ width: "10%", fontWeight: "bold", padding: "0" }}>Invoice To</td>
      <td style={{ width: "2%", padding: "0" }}>:</td>
      <td style={{ width: "38%", textAlign: "left", padding: "0" }}>{purchase.client?.name || " "}</td>
      <td> </td>
      <td style={{ width: "15%", fontWeight: "bold",padding: "5px" }}>Due Amount</td>
      <td style={{ width: "2%", padding: "0" }}>:</td>
      <td style={{ width: "10%", textAlign: "right", padding: "0" }}>
        <span className="red-text">{formatCurrency(purchase.due_amount) || " "}</span>
      </td>
    </tr>

    <tr>
      <td style={{ fontWeight: "bold", padding: "0" }}>Address</td>
      <td style={{ padding: "0" }}>:</td>
      <td style={{ textAlign: "left", padding: "0" }}>{purchase.client?.address || " "}</td>
      <td> </td>
      <td style={{ fontWeight: "bold", padding: "0" }}>Invoice No</td>
      <td style={{ padding: "0" }}>:</td>
      <td style={{ textAlign: "right", padding: "0" }}>{purchase.invoice_number || " "}</td>
    </tr>

    <tr>
      <td style={{ fontWeight: "bold", padding: "0" }}>Att</td>
      <td style={{ padding: "0" }}>:</td>
      <td style={{ textAlign: "left", padding: "0" }}>{purchase.client?.name || " "}</td>
      <td> </td>
      <td style={{ fontWeight: "bold", padding: "0" }}>Invoice Date</td>
      <td style={{ padding: "0" }}>:</td>
      <td style={{ textAlign: "right", padding: "0" }}>
        {new Date(purchase.created_at).toLocaleDateString() || " "}
      </td>
    </tr>

    <tr>
      <td style={{ fontWeight: "bold", padding: "0" }}>Phone</td>
      <td style={{ padding: "0" }}>:</td>
      <td style={{ textAlign: "left", padding: "0" }}>{purchase.client?.phone || " "}</td>
      <td> </td>
      <td style={{ fontWeight: "bold", padding: "0" }}>Status</td>
      <td style={{ padding: "0" }}>:</td>
      <td style={{ textAlign: "right", padding: "0" }}>{purchase.status || " "}</td>
    </tr>

    <tr>
      <td style={{ fontWeight: "bold", padding: "0" }}>Email</td>
      <td style={{ padding: "0" }}>:</td>
      <td style={{ textAlign: "left", padding: "0" }}>{purchase.client?.email || " "}</td>
      <td> </td>
      <td style={{ fontWeight: "bold", padding: "0" }}>Last Payment Date</td>
      <td style={{ padding: "0" }}>:</td>
      <td style={{ textAlign: "right", padding: "0" }}>
        {purchase.last_payment_date ? new Date(purchase.last_payment_date).toLocaleDateString() : " "}
      </td>
    </tr>
  </tbody>
</table>
