import { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "../context/CartContext";
import QRCode from "qrcode";
import JsBarcode from "jsbarcode";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { inr } from "../utils/currency";

// ---- SETTINGS ----
const ORG = {
  BRAND: "Buzz & Barrel",
  TAGLINE: "Eat. Sip. Celebrate.",
  GSTIN: "22AAAAA0000A1Z5",
  LOGO_URL: "/logo-buzz-barrel.png",
  ADDRESS1: "2nd Floor, Crescent Galleria, MG Road",
  ADDRESS2: "Gurugram, Haryana 122002, India",
  CONTACT: "+91 98xx-xx-xxxx • hello@buzzbarrel.example",
  WIFI: { SSID: "BuzzBarrel-Guest", PASS: "barrel@2025" },
};
const TAX_RATE = 0.05; // 5% total => CGST 2.5 + SGST 2.5
const DEFAULT_UPI = { VPA: "buzzbarrel@oksbi", NAME: "Buzz & Barrel" };
// -------------------

function genOrderId() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BB-${yyyy}${mm}${dd}-${rand}`;
}

export default function Bill() {
  const { items, subtotal: ctxSubtotal, clear } = useCart();

  const [cust, setCust] = useState({ name: "", phone: "", email: "" });
  const [tableNo, setTableNo] = useState("");
  const [server, setServer] = useState("");
  const [orderId, setOrderId] = useState(genOrderId());
  const [payMode, setPayMode] = useState("card_upi"); // 'cash' | 'card_upi'

  const [upi, setUpi] = useState(DEFAULT_UPI);
  const [upiDynamic, setUpiDynamic] = useState(true);

  const [orderQrUrl, setOrderQrUrl] = useState("");
  const [upiQrUrl, setUpiQrUrl] = useState("");
  const barcodeRef = useRef(null);
  const billRef = useRef(null);

  const subtotal = useMemo(() => Math.max(0, Math.round(ctxSubtotal)), [ctxSubtotal]);
  const cgst = useMemo(() => Math.round(subtotal * (TAX_RATE / 2)), [subtotal]);
  const sgst = useMemo(() => Math.round(subtotal * (TAX_RATE / 2)), [subtotal]);
  const taxTotal = useMemo(() => cgst + sgst, [cgst, sgst]);
  const grossTotal = useMemo(() => subtotal + taxTotal, [subtotal, taxTotal]);

  const roundedTotal = useMemo(
    () => (payMode === "cash" ? Math.round(grossTotal) : grossTotal),
    [grossTotal, payMode]
  );
  const roundOff = useMemo(() => roundedTotal - grossTotal, [roundedTotal, grossTotal]);

  const canPrint = useMemo(
    () => cust.name && cust.phone && cust.email && items.length > 0 && tableNo,
    [cust, items, tableNo]
  );

  // Order QR: { orderId, total }
  useEffect(() => {
    const payload = { orderId, total: roundedTotal };
    QRCode.toDataURL(JSON.stringify(payload), { margin: 1, width: 180 })
      .then(setOrderQrUrl)
      .catch(() => setOrderQrUrl(""));
  }, [orderId, roundedTotal]);

  // Code128 barcode
  useEffect(() => {
    if (!barcodeRef.current) return;
    try {
      JsBarcode(barcodeRef.current, orderId, {
        format: "CODE128",
        width: 2,
        height: 50,
        displayValue: true,
        fontSize: 12,
        margin: 4,
      });
    } catch { /* noop */ }
  }, [orderId]);

  // UPI QR
  useEffect(() => {
    const params = new URLSearchParams({
      pa: upi.VPA,
      pn: upi.NAME,
      cu: "INR",
      tn: orderId,
    });
    if (upiDynamic) params.set("am", String(roundedTotal));
    const upiUrl = `upi://pay?${params.toString()}`;
    QRCode.toDataURL(upiUrl, { margin: 1, width: 180 })
      .then(setUpiQrUrl)
      .catch(() => setUpiQrUrl(""));
  }, [upi, upiDynamic, roundedTotal, orderId]);

  const onPrint = () => {
    if (!canPrint) return;
    window.print();
  };

  const onExportPDF = async () => {
    const el = billRef.current;
    if (!el) return;
    const canvas = await html2canvas(el, { scale: 2, backgroundColor: "#ffffff" });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ unit: "pt", format: "a4" });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let position = 0;
    let remaining = imgHeight;

    while (remaining > 0) {
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      remaining -= pageHeight;
      if (remaining > 0) {
        position = - (imgHeight - remaining);
        pdf.addPage();
      }
    }
    pdf.save(`${orderId}.pdf`);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 print:p-0">
      <div ref={billRef} className="bg-white text-black rounded-xl shadow print:shadow-none print:rounded-none">

        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={ORG.LOGO_URL}
                alt="Buzz & Barrel Logo"
                className="w-12 h-12 object-contain border border-gray-200 rounded"
                onError={(e)=>{ e.currentTarget.style.display='none'; }}
              />
              <div>
                <h1 className="text-2xl font-bold">{ORG.BRAND}</h1>
                <p className="text-sm">5-Star Pub & Restaurant</p>
                <p className="text-xs text-gray-600">GSTIN: {ORG.GSTIN}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold">{ORG.TAGLINE}</p>
              <p className="text-xs text-gray-600">Bill generated on {new Date().toLocaleString()}</p>
            </div>
          </div>

          {/* Meta Row */}
          <div className="mt-4 grid md:grid-cols-4 gap-3">
            <div className="md:col-span-2">
              <label className="block text-[11px] text-gray-600 mb-1">Order ID</label>
              <div className="flex gap-2">
                <input readOnly value={orderId} className="w-full border px-3 py-2 rounded bg-gray-50" />
                <button
                  type="button"
                  onClick={() => setOrderId(genOrderId())}
                  className="px-3 py-2 border rounded text-xs print:hidden"
                  title="Regenerate Order ID"
                >
                  New
                </button>
              </div>
            </div>
            <div>
              <label className="block text-[11px] text-gray-600 mb-1">Table No.</label>
              <input
                value={tableNo}
                onChange={(e) => setTableNo(e.target.value.replace(/\D/g, ""))}
                placeholder="e.g., 12"
                className="w-full border px-3 py-2 rounded"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-600 mb-1">Server</label>
              <input
                value={server}
                onChange={(e)=>setServer(e.target.value)}
                placeholder="Staff name / ID"
                className="w-full border px-3 py-2 rounded"
              />
            </div>
          </div>
        </div>

        {/* Customer + Pay Mode + Codes */}
        <div className="p-6 grid md:grid-cols-3 gap-4 print:bg-white">
          <div>
            <label className="block text-[11px] text-gray-600 mb-1">Customer Name</label>
            <input value={cust.name} onChange={e=>setCust(v=>({...v, name:e.target.value}))} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-[11px] text-gray-600 mb-1">Phone</label>
            <input value={cust.phone} onChange={e=>setCust(v=>({...v, phone:e.target.value}))} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-[11px] text-gray-600 mb-1">Email</label>
            <input value={cust.email} onChange={e=>setCust(v=>({...v, email:e.target.value}))} className="w-full border px-3 py-2 rounded" />
          </div>

          {/* Payment + UPI */}
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] text-gray-600 mb-1">Payment Mode</label>
              <select
                className="w-full border px-3 py-2 rounded"
                value={payMode}
                onChange={(e)=>setPayMode(e.target.value)}
              >
                <option value="card_upi">Card / UPI</option>
                <option value="cash">Cash</option>
              </select>
              {payMode === "cash" && (
                <p className="text-[11px] text-gray-600 mt-1">
                  Cash payments round to nearest rupee (see Round-off).
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-gray-600 mb-1">UPI VPA</label>
                <input
                  value={upi.VPA}
                  onChange={(e)=>setUpi(v=>({ ...v, VPA: e.target.value }))}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
              <div>
                <label className="block text-[11px] text-gray-600 mb-1">Payee Name</label>
                <input
                  value={upi.NAME}
                  onChange={(e)=>setUpi(v=>({ ...v, NAME: e.target.value }))}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
              <label className="col-span-2 inline-flex items-center gap-2 text-[12px]">
                <input type="checkbox" checked={upiDynamic} onChange={e=>setUpiDynamic(e.target.checked)} />
                Dynamic amount in UPI QR ({inr(roundedTotal)})
              </label>
            </div>
          </div>

          {/* Codes */}
          <div className="justify-self-end flex flex-col items-center gap-3">
            {/* Order QR */}
            {orderQrUrl ? (
              <img src={orderQrUrl} alt="Order QR" className="w-[120px] h-[120px] border border-gray-300 rounded" />
            ) : (
              <div className="w-[120px] h-[120px] grid place-items-center text-xs text-gray-500 border border-dashed border-gray-300 rounded">QR loading…</div>
            )}
            <span className="text-[11px] text-gray-600">Order QR (ID + Total)</span>

            {/* Barcode */}
            <svg ref={barcodeRef} />
            <span className="text-[11px] text-gray-600">Order ID (Code128)</span>

            {/* UPI QR */}
            {upiQrUrl ? (
              <img src={upiQrUrl} alt="UPI QR" className="w-[120px] h-[120px] border border-gray-300 rounded" />
            ) : (
              <div className="w-[120px] h-[120px] grid place-items-center text-xs text-gray-500 border border-dashed border-gray-300 rounded">UPI QR…</div>
            )}
            <span className="text-[11px] text-gray-600">{upiDynamic ? "UPI (Dynamic Amount)" : "UPI (Static – No Amount)"}</span>
          </div>
        </div>

        {/* Items */}
        <div className="px-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y bg-gray-50">
                <th className="text-left p-2">Item</th>
                <th className="text-right p-2">Price</th>
                <th className="text-center p-2">Qty</th>
                <th className="text-right p-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map(it => (
                <tr key={it.id} className="border-b">
                  <td className="p-2">
                    {it.name}
                    {it.meta && <div className="text-xs text-gray-500">{it.meta}</div>}
                  </td>
                  <td className="p-2 text-right">{inr(it.price)}</td>
                  <td className="p-2 text-center">{it.qty}</td>
                  <td className="p-2 text-right">{inr(it.price * it.qty)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr><td colSpan={3} className="p-2 text-right">Subtotal</td><td className="p-2 text-right">{inr(subtotal)}</td></tr>
              <tr><td colSpan={3} className="p-2 text-right">CGST (2.5%)</td><td className="p-2 text-right">{inr(cgst)}</td></tr>
              <tr><td colSpan={3} className="p-2 text-right">SGST (2.5%)</td><td className="p-2 text-right">{inr(sgst)}</td></tr>
              <tr className="font-medium"><td colSpan={3} className="p-2 text-right">Total</td><td className="p-2 text-right">{inr(grossTotal)}</td></tr>
              {payMode === "cash" && (
                <>
                  <tr><td colSpan={3} className="p-2 text-right">Round-off</td><td className="p-2 text-right">{roundOff >= 0 ? "+" : ""}{inr(Math.abs(roundOff))}</td></tr>
                  <tr className="font-semibold"><td colSpan={3} className="p-2 text-right">Payable (Cash)</td><td className="p-2 text-right">{inr(roundedTotal)}</td></tr>
                </>
              )}
              {payMode !== "cash" && (
                <tr className="font-semibold"><td colSpan={3} className="p-2 text-right">Payable</td><td className="p-2 text-right">{inr(roundedTotal)}</td></tr>
              )}
            </tfoot>
          </table>
        </div>

        {/* Address & Footer */}
        <div className="p-6 border-t grid md:grid-cols-2 gap-4">
          <div className="text-sm leading-6">
            <div className="font-semibold">{ORG.BRAND}</div>
            <div>{ORG.ADDRESS1}</div>
            <div>{ORG.ADDRESS2}</div>
            <div>{ORG.CONTACT}</div>
          </div>
          <div className="text-sm leading-6">
            <div className="font-semibold">Wi-Fi (Guests)</div>
            <div>SSID: {ORG.WIFI.SSID}</div>
            <div>Password: {ORG.WIFI.PASS}</div>
            <div className="text-xs text-gray-600 mt-2">Please enjoy responsibly • Prices inclusive of taxes where applicable</div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 flex items-center justify-between gap-3">
          <div className="text-xs text-gray-700 leading-5">
            {`Warm regards, Team ${ORG.BRAND}`}
            <br />
            {`“Good food. Great company. ${ORG.TAGLINE}”`}
          </div>
          <div className="flex gap-2 print:hidden">
            <button onClick={clear} className="px-4 py-2 border rounded">Clear Cart</button>
            <button onClick={onPrint} disabled={!canPrint} className={`px-4 py-2 rounded ${canPrint ? "bg-black text-white" : "bg-gray-300 text-gray-600 cursor-not-allowed"}`}>
              Print
            </button>
            <button onClick={onExportPDF} disabled={!canPrint} className={`px-4 py-2 rounded ${canPrint ? "bg-red-600 text-white" : "bg-gray-300 text-gray-600 cursor-not-allowed"}`}>
              Export PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
