"use client";

import { CommandBar, mergeStyleSets, SearchBox } from "@fluentui/react";
import { classNames } from "@fluentui/react/lib/components/Icon/Icon.styles";

const Navbar = () => {
  const items = [
    {
      key: "home",
      text: "Home",
      href: "/",
      className:NavbarStyles.meanuButton
    },
    {
      key: "entranceexam",
      text: "Entrance Exam",
      href: "/",
      className:NavbarStyles.meanuButton
    },
    {
      key: "studyMaterials",
      text: "Study Materials",
      href: "/",
      className:NavbarStyles.meanuButton
    },
    {
      key: "dashboard",
      text: "Dashboard",
      href: "/",
      className:NavbarStyles.meanuButton
    }, 
     {
      key: "intership",
      text: "Internships",
      href: "/",
      className:NavbarStyles.meanuButton
    },
     {
      key: "aboutus",
      text: "About us",
      href: "/",
      className:NavbarStyles.meanuButton
    },   
    {
      key: "contactus",
      text: "Contact Us",
      href: "/",
      className:NavbarStyles.meanuButton
    },
    // {
    //   key: "more",
    //   text: "More",
    //   href: "/",
    //   className:NavbarStyles.meanuButton
    // },
  ];

  const farItems = [
    {
      key: "search",
      onRender: () => (
        <SearchBox
          placeholder="Search..."
          styles={{
            root: {
              width: 200,
              marginLeft: 120,
              borderRadius: 50,
              overflow: "hidden",
            },
            field: {
              borderRadius: 50,
            },
          }}
        />
      ),
    },
  ];

  return (
    <div>
      <div
      style={{
        width: "100%",
        height:'100%',
        padding: "10px 0",
        justifyContent:'center',
        marginBottom:'200px'
      }}
    >
      <div style={{ display: "flex", justifyContent: "center",width:"100%" }}>
        <CommandBar
          items={items}
          farItems={farItems}
          styles={{
            root: {
              backgroundColor: "transparent",
              boxShadow: "none",
              paddingLeft: 0,
            },
          }}
        />
      </div>
    </div>
    <div></div>
    </div>
  );
};

const NavbarStyles = mergeStyleSets({
  meanuButton:{
    fontSize: 15,backgroundColor: "transparent"
  }
})

export default Navbar;
