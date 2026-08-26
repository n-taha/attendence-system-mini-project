const router = require("express").Router();
const {
  getAllUser,
  getUserById,
  postUser,
  deleteUserById,
  patchUserById,
  putUserById
} = require("../controllers/user");
/*
 - Get All Users, include
 - Filter
 - Sort
 - Pagination
 -Select Properties
 - @route - api/v1/users?sort=["by", "name"]
 - @method GET
 - @visibilty PRIVATE
*/

/**
 * Get user By Id
 * @method GET
 */

router.get("/:userId", getUserById);

/**
 * update user By Id
 * @method PUT
 */

router.put("/:userId",putUserById);


/**
 * update user By Id
 * @method PATCH
 */

router.patch("/:userId", patchUserById);



/**
 * Delete user By Id
 * @method DELETE
 */

router.delete("/:userId", deleteUserById);


/**
 * GET all User
 * @method GET
 */

router.get("/",  getAllUser);

/**
 * Create a new user
 * @method POST
 */

router.post("/", postUser);

// Get User Id or Email



module.exports = router;
