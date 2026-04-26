const express = require("express");
const router = express.Router();
const Contact = require("../../models/Contact");

const auth = require("../../middleware/auth");

// @route GET api/contacts/test
// @description tests contacts route
// @access Public
router.get("/test", (req, res) => res.send("Contact route testing!"));

// @route GET api/contacts
// @description Get all contacts for a user
// @access Private
router.get("/", auth, (req, res) => {
  Contact.find({ user: req.user.id })
    .then((contacts) => res.json(contacts))
    .catch(() => res.status(404).json({ error: "No contacts found" }));
});

// @route GET api/contacts/contact/:id
// @description Get single Contact by id
// @access Private
router.get("/contact/:id", auth, (req, res) => {
  Contact.findOne({ _id: req.params.id, user: req.user.id })
    .then((contact) => res.json(contact))
    .catch(() => res.status(404).json({ error: "No Contact found" }));
});

// @route POST api/contacts
// @description add/save Contact
// @access Private
router.post("/", auth, (req, res) => {
  const { name, email, phone } = req.body;
  Contact.create({ name, email, phone, user: req.user.id })
    .then(() => res.json({ msg: "Contact added successfully" }))
    .catch(() =>
      res.status(400).json({ error: "Unable to add this Contact" }),
    );
});

// @route PUT api/contacts/:id
// @description Update Contact
// @access Private
router.put("/:id", auth, (req, res) => {
  const { name, email, phone } = req.body;
  Contact.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, { name, email, phone })
    .then(() => res.json({ msg: "Updated successfully" }))
    .catch(() =>
      res.status(400).json({ error: "Unable to update the Database" }),
    );
});

// @route DELETE api/contacts/:id
// @description Delete Contact by id
// @access Private
router.delete("/:id", auth, (req, res) => {
  const contactId = req.params.id;

  if (!contactId.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({ error: "Invalid contact ID format" });
  }

  Contact.findOneAndDelete({ _id: contactId, user: req.user.id })
    .then((contact) => {
      if (!contact) {
        return res.status(404).json({ error: "No such Contact found" });
      }
      res.json({ msg: "Contact entry deleted successfully" });
    })
    .catch((err) => {
      console.error("Delete error:", err);
      res.status(500).json({ error: "Unable to delete the Contact" });
    });
});

module.exports = router;
