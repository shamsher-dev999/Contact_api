import express from 'express';
import { deleteContactById, getContact, getContactById, getContactUserById, newContact, updateContactById } from '../Controllers/contact.js';
import { isAuthenticated } from '../Middlewares/Auth.js';

const router = express.Router();


//create new contact
router.post('/new',isAuthenticated,newContact)

//get all contact
router.get('/', getContact);

//get one contact by id
router.get('/:id', getContactById)

//update contact by id
router.put('/:id',isAuthenticated, updateContactById)

// delete contact by id
router.delete('/:id',isAuthenticated, deleteContactById)

// get contact by specific user id
router.get('/userid/:id', getContactUserById)

export default router;