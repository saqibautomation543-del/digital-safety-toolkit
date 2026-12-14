import unittest

import safety_api


class Module4Tests(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        # Compile C++ engine once before running tests
        safety_api.compile_cpp()

    def setUp(self):
        self.client = safety_api.app.test_client()

    def analyze(self, problem):
        return self.client.post(
            "/api/assist",
            json={"problem": problem}
        )

    def test_health_api(self):
        response = self.client.get("/api/health")

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json["success"])

    def test_immediate_danger(self):
        response = self.analyze(
            "I am in danger and need emergency help"
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json["category"],
            "immediate_danger"
        )
        self.assertTrue(
            len(response.json["official_resources"]) > 0
        )

    def test_financial_fraud(self):
        response = self.analyze(
            "My JazzCash account has fraud and money stolen"
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json["category"],
            "financial_fraud"
        )

    def test_cybercrime(self):
        response = self.analyze(
            "My online account has been hacked"
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json["category"],
            "cybercrime"
        )

    def test_lost_documents(self):
        response = self.analyze(
            "I lost my CNIC"
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json["category"],
            "lost_documents"
        )

        resources = response.json["official_resources"]

        self.assertTrue(
            any(
                resource["id"] == "nadra"
                for resource in resources
            )
        )

    def test_empty_problem(self):
        response = self.analyze("")

        self.assertEqual(response.status_code, 400)
        self.assertFalse(response.json["success"])

    def test_invalid_json(self):
        response = self.client.post(
            "/api/assist",
            data="invalid",
            content_type="application/json"
        )

        self.assertEqual(response.status_code, 400)


if __name__ == "__main__":
    unittest.main(verbosity=2)