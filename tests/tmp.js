// Replacing LLM function with mock function with a pre-set return value
// avoid calling the real code - slow, expensive
// not what we are trying to test
// future - we'd write separate tests for LLM feature

jest.mock("../services/message_sorter", () => {
    return jest.fn().mockResolvedValue(['Mock Department'])
})


describe('Home Page Request', () => {

    it('should return the home page with the developer name', async () => {

        //AAA
        // Arrange the test scenario
        // Action
        // Assert - did the action work as expected?
        // Arrange -

        //Action - make a request to the home page
        const response = await request(app).get('/')

        //Assert - did the action work as expected?
        expect(response.statusCode).toBe(200) // status code fo ok
        expect(response.text).toContain('Ryad') // Use the name of the developer 
    })
})

// Test suites - related test for the same feature
describe('Post feedback form', () => {

    beforeEach(async () => {      // delete everything in the database
        await Feedback.destroy({ truncate: true })
    })

    // Happy path - does this work correctly, with valid or expected data
    it('should store posted feedback in the database', async () => {

        // Arrange - example feedback info
        const exampleFeedback = { name: 'test name', email: 'test@test.com', comments: 'test comments', isCurrentStudent: 'no' }
        const urlEncodedData = new URLSearchParams(exampleFeedback).toString()

        // Action - send post request, including form data
        const response = await request(app).post('/submit-feedback').send(urlEncodedData)

        // Assert
        // - Check user sees thank you message


        expect(response.statusCode).toBe(200)
        expect(response.text).toContain('Thank you for your feedback! We have saved it to the database.')
        // - Check there is one new feedback in the database

        const feedbacksInDatabase = await Feedback.count()
        expect(feedbacksInDatabase).toBe(1)

        // - Check the name, email, comments, isCurrentStudent are saved in the correct columns

        const firstFeedback = await Feedback.findOne()
        expect(firstFeedback.name).toBe('test name')

        expect(firstFeedback).toMatchObject(exampleFeedback) // check all the columns match the example feedback

        // What about departments? LLM feature
        expect(firstFeedback.departments).toEqual(['Mock Department']) //content of Array or object

    })

    // Unhappy paths - weird data, errors handling
it('should reject feedback with no comments', async () => {
// arrange
const exampleFeedback = {name: 'test name', email: 'test@test.com', comments: '', isCurrentStudent: 'no'}
const urlEncodedData = new URLSearchParams (exampleFeedback) . toString()

// action - send request with empty string comments
const response = await request(app).post('/submit-feedback' ). send(urlEncodedData)

// assert - nothing in database, error message shown to user
const feedbacksInDatabase = await Feedback. count()
expect(feedbacksInDatabase).toBe(0) // nothing saved

})


})

