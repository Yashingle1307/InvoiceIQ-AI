const Invoice = require("../models/Invoice");

// @desc    Create new invoice
// @route   POST /api/invoices
// @access  Private
exports.createInvoice = async (req, res) => {
  try {
    const {
      invoiceNumber,
      invoiceDate,
      dueDate,
      billFrom,
      billTo,
      items,
      notes,
      paymentTerms,
    } = req.body;

    if (!invoiceNumber?.trim()) {
      return res.status(400).json({ message: "Invoice number is required" });
    }
    if (!billTo?.clientName?.trim()) {
      return res.status(400).json({ message: "Client name is required" });
    }
    if (!dueDate) {
      return res.status(400).json({ message: "Due date is required" });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "At least one line item is required" });
    }

    const normalizedItems = items.map((item, index) => {
      const name = String(item.name || "").trim();
      if (!name) {
        throw new Error(`Line item ${index + 1}: name is required`);
      }
      const quantity = Number(item.quantity);
      const unitPrice = Number(item.unitPrice);
      if (!Number.isFinite(quantity) || quantity <= 0) {
        throw new Error(`Line item ${index + 1}: quantity must be greater than 0`);
      }
      if (!Number.isFinite(unitPrice) || unitPrice < 0) {
        throw new Error(`Line item ${index + 1}: unit price must be 0 or greater`);
      }
      const taxPercent = Number(item.taxPercent) || 0;
      const lineSubtotal = quantity * unitPrice;
      const lineTotal = lineSubtotal * (1 + taxPercent / 100);
      return {
        name,
        quantity,
        unitPrice,
        taxPercent,
        total: Number.isFinite(Number(item.total)) ? Number(item.total) : lineTotal,
      };
    });

    let subtotal = 0;
    let taxTotal = 0;
    normalizedItems.forEach((item) => {
      const lineSubtotal = item.unitPrice * item.quantity;
      subtotal += lineSubtotal;
      taxTotal += (lineSubtotal * item.taxPercent) / 100;
    });

    const total = subtotal + taxTotal;

    const invoice = new Invoice({
      user: req.user._id,
      invoiceNumber: invoiceNumber.trim(),
      invoiceDate,
      dueDate,
      billFrom,
      billTo,
      items: normalizedItems,
      notes,
      paymentTerms,
      subtotal,
      taxTotal,
      total,
    });

    await invoice.save();
    res.status(201).json(invoice);
  } catch (error) {
    const isClientError =
      error.message?.includes("Line item") ||
      error.name === "ValidationError";

    res.status(isClientError ? 400 : 500).json({
      message: isClientError ? error.message : "Error creating invoice",
      error: error.message,
    });
  }
};

// @desc    Get all invoices of logged-in user
// @route   GET /api/invoices
// @access  Private
exports.getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({user: req.user.id}).populate("user", "name email");
    res.json(invoices);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching invoice", error: error.message });
  }
};

// @desc    Get single invoice by ID
// @route   GET /api/invoices/:id
// @access  Private
exports.getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id).populate("user", "name email");
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });

    // Check if the invoice belongs to the user
    if (invoice.user._id.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    res.json(invoice);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching invoice", error: error.message });
  }
};

// @desc    Update invoice
// @route   PUT /api/invoices/:id
// @access  Private
exports.updateInvoice = async (req, res) => {
  try {
    const {
      invoiceNumber,
      invoiceDate,
      dueDate,
      billFrom,
      billTo,
      items,
      notes,
      paymentTerms,
      status,
    } = req.body;

    // recalculate totals if items changed
    let subtotal = 0;
    let taxTotal = 0;
    if (items && items.length > 0) {
      items.forEach((item) => {
        subtotal += item.unitPrice * item.quantity;
        taxTotal += ((item.unitPrice * item.quantity) * (item.taxPercent || 0)) / 100;
      });
    }

    const total = subtotal + taxTotal;

    const updatedInvoice = await Invoice.findByIdAndUpdate(
      req.params.id,
      {
        invoiceNumber,
        invoiceDate,
        dueDate,
        billFrom,
        billTo,
        items,
        notes,
        paymentTerms,
        status,
        subtotal,
        taxTotal,
        total,
      },
      { new: true }
    );

    if (!updatedInvoice) return res.status(404).json({ message: "Invoice not found" });

    res.json(updatedInvoice);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating invoice", error: error.message });
  }
};

// @desc    Delete invoice
// @route   DELETE /api/invoices/:id
// @access  Private
exports.deleteInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndDelete(req.params.id);
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });
    res.json({ message: "Invoice deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting invoice", error: error.message });
  }
};
