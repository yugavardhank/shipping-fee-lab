from shipping.fees import shipping_fee


ORDERS = [
    (500, "local", "standard", 100),
    (5001, "local", "standard", 800),
    (1000, "national", "express", 3000),
    (2100, "remote", "standard", 500),
    (800, "local", "express", 900),
    (2500, "national", "standard", 2400),
]


if __name__ == "__main__":
    for order in ORDERS:
        weight, destination, speed, value = order
        print(f"{weight:4} g  {destination:8}  {speed:8}  "
              f"order Rs {value:4}  shipping Rs {shipping_fee(*order)}")
