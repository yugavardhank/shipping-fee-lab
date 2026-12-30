import unittest

from shipping.fees import shipping_fee


class ShippingTests(unittest.TestCase):
    def test_small_local_parcel(self):
        self.assertEqual(shipping_fee(350, "local", "standard", 800), 40)

    def test_national_express_parcel(self):
        self.assertEqual(shipping_fee(1200, "national", "express", 900), 160)
