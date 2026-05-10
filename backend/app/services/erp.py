import pandas as pd
from io import BytesIO

class SmartERP:
    def process_file(self, file_content: bytes, file_type: str):
        if file_type == "csv":
            df = pd.read_csv(BytesIO(file_content))
        else:
            df = pd.read_excel(BytesIO(file_content))
        
        return df.to_dict(orient="records")

    def execute_command(self, df_data: list, command: str):
        df = pd.DataFrame(df_data)
        
        # Simple rule-based command parsing for demo
        # Example: "Reduce inventory by 5 units for product Burger"
        command = command.lower()
        if "reduce inventory" in command:
            try:
                # Mock parsing: "reduce inventory by 5 units for product Burger"
                parts = command.split(" ")
                amount = int(parts[3])
                product_name = parts[-1].capitalize()
                
                if "name" in df.columns and "inventory" in df.columns:
                    df.loc[df['name'] == product_name, 'inventory'] -= amount
                    return {
                        "success": True, 
                        "message": f"Reduced inventory of {product_name} by {amount}",
                        "data": df.to_dict(orient="records")
                    }
            except Exception as e:
                return {"success": False, "message": f"Error parsing command: {str(e)}"}
                
        return {"success": False, "message": "Command not recognized. Try 'Reduce inventory by [X] units for product [Name]'"}

smart_erp = SmartERP()
