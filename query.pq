let
    Source = Odbc.Query("dsn=EnergyPortfolio02", "SELECT * FROM reporting")
in
    Source
