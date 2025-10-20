/**
 * @swagger
 * tags:
 *   name: Onboarding
 *   description: User onboarding and profile management endpoints
 */

/**
 * @swagger
 * /api/onboarding/user-types:
 *   get:
 *     summary: Get all available user types
 *     tags: [Onboarding]
 *     responses:
 *       200:
 *         description: User types retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: User types retrieved successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/UserType'
 *             example:
 *               status: success
 *               message: User types retrieved successfully
 *               data:
 *                 - id: 1
 *                   name: Traveller
 *                   description: Users who travel and use the platform
 *                 - id: 2
 *                   name: Planner
 *                   description: Travel planners and agents
 *                 - id: 3
 *                   name: Both
 *                   description: Both traveller and planner
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/onboarding/interests:
 *   get:
 *     summary: Get all available interests
 *     tags: [Onboarding]
 *     responses:
 *       200:
 *         description: Interests retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Interests retrieved successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Interest'
 *             example:
 *               status: success
 *               message: Interests retrieved successfully
 *               data:
 *                 - interest_id: 1
 *                   name: Adventure
 *                   description: Outdoor and adventure activities
 *                   icon: adventure-icon
 *                 - interest_id: 2
 *                   name: Culture
 *                   description: Cultural experiences and heritage sites
 *                   icon: culture-icon
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/onboarding/user-type:
 *   patch:
 *     summary: Update user type
 *     tags: [Onboarding]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - usertype_id
 *             properties:
 *               usertype_id:
 *                 type: integer
 *                 example: 1
 *                 description: User type identifier (1=Traveller, 2=Planner, 3=Both)
 *     responses:
 *       200:
 *         description: User type updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 *             example:
 *               status: success
 *               message: User type updated successfully
 *               data: null
 *       400:
 *         description: Invalid user type or validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/onboarding/trip-purpose:
 *   patch:
 *     summary: Update user trip purpose
 *     tags: [Onboarding]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - purposeIds
 *             properties:
 *               purposeIds:
 *                 type: array
 *                 items:
 *                   type: integer
 *                 example: [1, 2, 3]
 *                 description: Array of trip purpose IDs
 *     responses:
 *       200:
 *         description: Trip purpose updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 *             example:
 *               status: success
 *               message: Trip purpose updated successfully
 *               data: null
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/onboarding/planner:
 *   patch:
 *     summary: Update planner profile details
 *     tags: [Onboarding]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               business_name:
 *                 type: string
 *                 example: Amazing Travel Agency
 *                 description: Business or agency name
 *               years_of_experience:
 *                 type: integer
 *                 example: 5
 *                 description: Years of experience as a planner
 *               specialties:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: [Europe, Asia, Adventure Travel]
 *                 description: Travel specialties
 *               bio:
 *                 type: string
 *                 example: Professional travel planner with focus on adventure travel
 *                 description: Planner biography
 *     responses:
 *       200:
 *         description: Planner profile updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 *             example:
 *               status: success
 *               message: Planner profile updated successfully
 *               data: null
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/onboarding/user/{user_id}:
 *   get:
 *     summary: Get user by ID
 *     tags: [Onboarding]
 *     parameters:
 *       - in: path
 *         name: user_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: User ID
 *         example: 1
 *     responses:
 *       200:
 *         description: User retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: User retrieved successfully
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Invalid user ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/onboarding/user:
 *   get:
 *     summary: Get authenticated user profile
 *     tags: [Onboarding]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: User profile retrieved successfully
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *             example:
 *               status: success
 *               message: User profile retrieved successfully
 *               data:
 *                 user_id: 1
 *                 first_name: John
 *                 last_name: Doe
 *                 email: john.doe@example.com
 *                 is_verified: true
 *                 is_onboarded: true
 *                 usertype_id: 1
 *                 travel_frequency: Monthly
 *                 budget_range: $1000-$3000
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   patch:
 *     summary: Update user details
 *     tags: [Onboarding]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 maxLength: 45
 *                 example: John
 *                 description: User's first name
 *               last_name:
 *                 type: string
 *                 maxLength: 45
 *                 example: Doe
 *                 description: User's last name
 *               phone_number:
 *                 type: string
 *                 example: +1234567890
 *                 description: User's phone number
 *               travel_frequency:
 *                 type: string
 *                 example: Monthly
 *                 description: How often the user travels
 *               budget_range:
 *                 type: string
 *                 example: $1000-$3000
 *                 description: User's budget range for trips
 *     responses:
 *       200:
 *         description: User details updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 *             example:
 *               status: success
 *               message: User details updated successfully
 *               data: null
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/onboarding/interests:
 *   patch:
 *     summary: Update user interests
 *     tags: [Onboarding]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - interestIds
 *             properties:
 *               interestIds:
 *                 type: array
 *                 items:
 *                   type: integer
 *                 example: [1, 2, 3, 4]
 *                 description: Array of interest IDs to associate with the user
 *     responses:
 *       200:
 *         description: User interests updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 *             example:
 *               status: success
 *               message: User interests updated successfully
 *               data: null
 *       400:
 *         description: Validation error or invalid interest IDs
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
